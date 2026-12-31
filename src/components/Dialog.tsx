import { Icon } from './Icon';
import { usePresence } from '../utils/motion';
import {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
  useLayoutEffect,
  useId,
  useRef,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Button, IconButton } from './Button';
import { cn } from '../utils/cn';

// Custom scrollbars can take up space even on systems with overlay scrollbars.
// Compensate only for the width that scrollbar-gutter did not preserve.
const pagePadding = new WeakMap<HTMLElement, string>();

function showDialog(dialog: HTMLDialogElement) {
  const { documentElement: root, body, defaultView } = dialog.ownerDocument;
  const hasScrollbar = !!defaultView && defaultView.innerWidth > root.clientWidth;
  // The viewport can expand while a stable gutter still keeps the body the same width.
  const width = body.clientWidth;
  dialog.toggleAttribute('data-air-gutter', hasScrollbar);
  dialog.showModal();
  if (!hasScrollbar || pagePadding.has(root)) return;

  const gap = body.clientWidth - width;
  if (gap > 0) {
    pagePadding.set(root, root.style.paddingInlineEnd);
    const padding = parseFloat(defaultView.getComputedStyle(root).paddingInlineEnd);
    root.style.paddingInlineEnd = `${padding + gap}px`;
  }
}

function restorePagePadding(dialog: HTMLDialogElement) {
  const root = dialog.ownerDocument.documentElement;
  const previous = pagePadding.get(root);
  if (previous === undefined || root.querySelector('.air-dialog:modal')) return;
  root.style.paddingInlineEnd = previous;
  pagePadding.delete(root);
}

function isBackdropClick(event: MouseEvent<HTMLDialogElement>): boolean {
  if (event.target !== event.currentTarget) return false;
  const { left, top, right, bottom } = event.currentTarget.getBoundingClientRect();
  return (
    event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom
  );
}

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  header?: ReactNode;
  width?: string | number;
  dismissible?: boolean;
  ariaLabel?: string;
  initialFocus?: string;
  hideCloseButton?: boolean;
  closeOnBackdrop?: boolean;
  keepMounted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  footer,
  size = 'md',
  header,
  width,
  ariaLabel,
  initialFocus,
  dismissible = true,
  hideCloseButton = false,
  closeOnBackdrop = true,
  keepMounted = true,
  className,
  children,
}: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const startedOutside = useRef(false);
  const { present, leaving, content } = usePresence(
    open,
    dialogRef,
    <>
      {(header !== undefined || title !== undefined || !hideCloseButton) && (
        <div className="air-dialog__header">
          {header ?? (
            <div>
              {title !== undefined && (
                <h3 id={titleId} className="air-dialog__title">
                  {title}
                </h3>
              )}
              {description !== undefined && <p className="air-dialog__desc">{description}</p>}
            </div>
          )}
          {!hideCloseButton && (
            <IconButton
              disabled={!dismissible}
              label="关闭弹窗"
              size="sm"
              variant="ghost"
              onClick={onClose}
            >
              <Icon name="X" size={16} />
            </IconButton>
          )}
        </div>
      )}
      <div className="air-dialog__body">{children}</div>
      {footer !== undefined && <div className="air-dialog__footer">{footer}</div>}
    </>,
  );

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      if (!dialog) return;
      if (dialog.open) dialog.close();
      restorePagePadding(dialog);
    };
  }, []);
  useLayoutEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open) {
      if (!el.open) {
        showDialog(el);
        if (initialFocus) el.querySelector<HTMLElement>(initialFocus)?.focus();
      }
    } else if (el.open) {
      el.close();
      restorePagePadding(el);
    }
  }, [open, initialFocus]);

  return (
    <dialog
      ref={dialogRef}
      aria-hidden={leaving || undefined}
      data-air-leaving={leaving || undefined}
      inert={leaving || undefined}
      aria-label={ariaLabel}
      style={{ width }}
      aria-labelledby={title && header === undefined ? titleId : undefined}
      className={cn(
        'air-dialog',
        size === 'sm' && 'air-dialog--sm',
        size === 'lg' && 'air-dialog--lg',
        className,
      )}
      onClose={(e) => restorePagePadding(e.currentTarget)}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        if (open && dismissible) onClose();
      }}
      onPointerDownCapture={(e) => {
        startedOutside.current = closeOnBackdrop && e.button === 0 && isBackdropClick(e);
      }}
      onClick={(e) => {
        if (closeOnBackdrop && startedOutside.current && isBackdropClick(e)) {
          if (open && dismissible) onClose();
        }
      }}
    >
      {(present || keepMounted) && content}
    </dialog>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  title: ReactNode;
  message: ReactNode;
  details?: readonly string[];
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  message,
  details,
  confirmLabel = '确认继续',
  cancelLabel = '取消',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      initialFocus="[data-cancel]"
      dismissible={!loading}
      title={title}
      size="sm"
      footer={
        <>
          <Button data-cancel variant="secondary" onClick={onCancel} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div style={{ fontSize: 'var(--air-text-base)', color: 'var(--air-muted)', lineHeight: 1.6 }}>
        {message}
      </div>
      {details && details.length > 0 && (
        <ul className="air-confirm-details">
          {details.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}

export type ConfirmOptions = Omit<
  ConfirmDialogProps,
  'open' | 'onCancel' | 'onConfirm' | 'loading'
>;
type Ask = (options: ConfirmOptions) => Promise<boolean>;
const ConfirmContext = createContext<Ask | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [options, setOptions] = useState<ConfirmOptions>();
  const pending = useRef<((value: boolean) => void) | undefined>(undefined);
  const finish = useCallback((value: boolean) => {
    pending.current?.(value);
    pending.current = undefined;
    setOptions(undefined);
  }, []);
  const ask = useCallback<Ask>(
    (next) =>
      new Promise((resolve) => {
        pending.current?.(false);
        pending.current = resolve;
        setOptions(next);
      }),
    [],
  );
  useEffect(() => {
    const cancel = () => finish(false);
    window.addEventListener('popstate', cancel);
    return () => {
      window.removeEventListener('popstate', cancel);
      pending.current?.(false);
    };
  }, [finish]);
  return (
    <ConfirmContext.Provider value={ask}>
      {children}
      <ConfirmDialog
        {...(options ?? { title: null, message: null })}
        open={!!options}
        onCancel={() => finish(false)}
        onConfirm={() => finish(true)}
      />
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const ask = useContext(ConfirmContext);
  if (!ask) throw new Error('useConfirm requires ConfirmProvider');
  return ask;
};
