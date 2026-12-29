import { createPortal } from 'react-dom';
import {
  useLayoutEffect,
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { IconButton } from './Button';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';
export type ToastPosition = 'top-center' | 'top-right' | 'bottom-right';

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  durationMs?: number;
}

interface ToastItem extends ToastInput {
  id: number;
  tone: ToastTone;
}

interface ToastContextValue {
  push: (input: ToastInput) => void;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_ICON: Record<ToastTone, { icon: ReactNode; color: string }> = {
  info: { icon: <Info size={16} />, color: 'var(--air-accent)' },
  success: { icon: <CheckCircle2 size={16} />, color: 'var(--air-success)' },
  warning: { icon: <AlertTriangle size={16} />, color: 'var(--air-warning)' },
  danger: { icon: <AlertCircle size={16} />, color: 'var(--air-danger)' },
};

let seq = 1;

export function ToastProvider({
  children,
  position = 'top-center',
}: {
  children: ReactNode;
  position?: ToastPosition;
}) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const [host, setHost] = useState<Element | null>(null);
  const showing = items.length > 0;
  useLayoutEffect(() => {
    if (!showing) return;
    const update = () =>
      setHost(
        document.activeElement?.closest('dialog[open]') ??
          Array.from(document.querySelectorAll('dialog[open]')).at(-1) ??
          document.body,
      );
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['open'],
    });
    return () => observer.disconnect();
  }, [showing]);

  const dismiss = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    (input: ToastInput) => {
      const id = seq++;
      const tone: ToastTone = input.tone ?? 'info';
      const durationMs = input.durationMs ?? 3200;
      setItems((prev) => [...prev.slice(-4), { ...input, id, tone }]);
      if (durationMs > 0) {
        window.setTimeout(() => dismiss(id), durationMs);
      }
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      {showing &&
        host &&
        createPortal(
          <div
            className={`air-toast-viewport air-toast-viewport--${position}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {items.map((item) => {
              const meta = TONE_ICON[item.tone];
              return (
                <div key={item.id} className="air-toast" role="status">
                  <span style={{ color: meta.color, marginTop: 2, flex: 'none' }}>{meta.icon}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="air-toast__title">{item.title}</div>
                    {item.description && <div className="air-toast__desc">{item.description}</div>}
                  </div>
                  <IconButton
                    label="关闭通知"
                    size="sm"
                    variant="ghost"
                    onClick={() => dismiss(item.id)}
                  >
                    <X size={14} />
                  </IconButton>
                </div>
              );
            })}
          </div>,
          host,
        )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside <ToastProvider>');
  }
  return ctx;
}
