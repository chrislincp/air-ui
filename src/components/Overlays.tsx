import {
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Button, type NativeButtonProps } from './Button';
import { Dialog, type DialogProps } from './Dialog';
import { DropdownPopup, type DropdownPopupProps } from './DropdownPopup';
import { cn } from '../utils/cn';

export interface PopoverProps extends Omit<DropdownPopupProps, 'role' | 'id'> {
  id?: string;
}
export const Popover = ({ id, className, width = 320, ...props }: PopoverProps) => {
  const generated = useId();
  return (
    <DropdownPopup
      role="dialog"
      width={width}
      id={id ?? generated}
      className={cn('air-popover', className)}
      {...props}
    />
  );
};

export const Tooltip = ({ content, children }: { content: ReactNode; children: ReactNode }) => {
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState<HTMLElement | null>(null);
  const open = hovered || !!focused;
  useLayoutEffect(() => {
    if (!focused) return;
    const existing = focused.getAttribute('aria-describedby');
    focused.setAttribute('aria-describedby', [existing, id].filter(Boolean).join(' '));
    return () => {
      const remaining = focused
        .getAttribute('aria-describedby')
        ?.split(/\s+/)
        .filter((token) => token !== id)
        .join(' ');
      if (remaining) focused.setAttribute('aria-describedby', remaining);
      else focused.removeAttribute('aria-describedby');
    };
  }, [id, focused]);
  return (
    <span
      ref={ref}
      className="air-tooltip-trigger"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target)}
      onBlur={() => setFocused(null)}
    >
      {children}
      <DropdownPopup
        open={open}
        anchor={ref}
        id={id}
        role="tooltip"
        width={200}
        className="air-tooltip"
        label={typeof content === 'string' ? content : '说明'}
        onDismiss={() => {
          setHovered(false);
          setFocused(null);
        }}
      >
        {content}
      </DropdownPopup>
    </span>
  );
};

export interface MenuItem {
  id: string;
  label: ReactNode;
  group?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}
export const DropdownMenu = ({
  items,
  children,
  label,
  ...props
}: NativeButtonProps & { items: readonly MenuItem[]; label: string }) => {
  const id = useId();
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const unavailable = props.disabled || props.loading;
  const expanded = open && !unavailable;
  useImperativeHandle(props.ref, () => anchor.current!, []);
  useEffect(() => {
    if (unavailable) setOpen(false);
  }, [unavailable]);
  return (
    <>
      <Button
        {...props}
        ref={anchor}
        aria-haspopup="menu"
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        onClick={(e) => {
          props.onClick?.(e);
          if (!e.defaultPrevented) setOpen(!open);
        }}
        onKeyDown={(e) => {
          props.onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {children}
      </Button>
      <DropdownPopup
        open={expanded}
        anchor={anchor}
        id={id}
        role="menu"
        label={label}
        className="air-menu"
        onDismiss={() => setOpen(false)}
      >
        <div
          onKeyDown={(e) => {
            const nodes = [
              ...e.currentTarget.querySelectorAll<HTMLButtonElement>('button:enabled'),
            ];
            const i = nodes.indexOf(e.target as HTMLButtonElement);
            if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
            e.preventDefault();
            const next =
              e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? nodes.length - 1
                  : (i + (e.key === 'ArrowDown' ? 1 : -1) + nodes.length) % nodes.length;
            nodes[next]?.focus();
          }}
        >
          {items.map((item, i) => (
            <div key={item.id}>
              {item.group && item.group !== items[i - 1]?.group && <small>{item.group}</small>}
              <button
                role="menuitem"
                tabIndex={-1}
                type="button"
                disabled={item.disabled}
                data-danger={item.danger}
                className="air-dropdown__option"
                onClick={() => {
                  setOpen(false);
                  anchor.current?.focus();
                  item.onSelect();
                }}
              >
                {item.label}
              </button>
            </div>
          ))}
        </div>
      </DropdownPopup>
    </>
  );
};
export const Drawer = ({
  className,
  side = 'right',
  ...props
}: DialogProps & { side?: 'right' | 'left' }) => (
  <Dialog {...props} className={cn('air-drawer', 'air-drawer--' + side, className)} />
);
