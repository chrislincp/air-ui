import { Icon } from './Icon';
import { useListMotion, exitItem } from '../utils/motion';
import { createPortal } from 'react-dom';
import {
  useLayoutEffect,
  createContext,
  useCallback,
  useContext,
  useState,
  useRef,
  type ReactNode,
} from 'react';
import { IconButton } from './Button';
import { Spinner } from './Spinner';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';
export type ToastPosition = 'top-center' | 'top-right' | 'bottom-right';

export interface ToastInput {
  title: string;
  description?: string;
  tone?: ToastTone;
  durationMs?: number;
  loading?: boolean;
}

interface ToastItem extends ToastInput {
  id: number;
  tone: ToastTone;
}

interface ToastContextValue {
  push: (input: ToastInput) => number;
  update: (id: number, patch: Partial<ToastInput>) => void;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TONE_ICON: Record<ToastTone, { icon: ReactNode; color: string }> = {
  info: { icon: <Icon name="Info" size={16} />, color: 'var(--air-accent)' },
  success: { icon: <Icon name="CheckCircle2" size={16} />, color: 'var(--air-success)' },
  warning: { icon: <Icon name="AlertTriangle" size={16} />, color: 'var(--air-warning)' },
  danger: { icon: <Icon name="AlertCircle" size={16} />, color: 'var(--air-danger)' },
};

let seq = 1;

export function ToastProvider({
  children,
  position = 'top-center',
}: {
  children: ReactNode;
  position?: ToastPosition;
}) {
  const viewport = useListMotion<HTMLDivElement>(position === 'bottom-right');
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

  const timers = useRef(new Map<number, number>());
  const dismiss = useCallback((id: number) => {
    window.clearTimeout(timers.current.get(id));
    timers.current.delete(id);
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);
  useLayoutEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((timer) => window.clearTimeout(timer));
      pending.clear();
    };
  }, []);
  useLayoutEffect(() => {
    for (const [id, timer] of timers.current) {
      if (!items.some((item) => item.id === id)) {
        window.clearTimeout(timer);
        timers.current.delete(id);
      }
    }
    for (const item of items) {
      if (timers.current.has(item.id)) continue;
      const duration = item.durationMs ?? (item.loading ? 0 : 3200);
      if (duration > 0)
        timers.current.set(
          item.id,
          window.setTimeout(() => dismiss(item.id), duration),
        );
    }
  }, [items, dismiss]);

  const push = useCallback((input: ToastInput) => {
    const id = seq++;
    const tone = input.tone ?? 'info';
    setItems((prev) => [...prev.slice(-4), { ...input, id, tone }]);
    return id;
  }, []);
  const update = useCallback((id: number, patch: Partial<ToastInput>) => {
    if (patch.durationMs !== undefined || patch.loading !== undefined) {
      window.clearTimeout(timers.current.get(id));
      timers.current.delete(id);
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              id,
              title: patch.title ?? item.title,
              tone: patch.tone ?? item.tone,
            }
          : item,
      ),
    );
  }, []);

  return (
    <ToastContext.Provider value={{ push, update, dismiss }}>
      {children}
      {showing &&
        host &&
        createPortal(
          <div
            ref={viewport}
            className={`air-toast-viewport air-toast-viewport--${position}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {items.map((item) => {
              const meta = TONE_ICON[item.tone];
              return (
                <div key={item.id} ref={exitItem} className="air-toast" role="status">
                  <span style={{ color: meta.color, marginTop: 2, flex: 'none' }}>
                    {item.loading ? <Spinner size={14} label="" /> : meta.icon}
                  </span>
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
                    <Icon name="X" size={14} />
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
