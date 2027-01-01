import { Icon } from './Icon';
import { usePresence } from '../utils/motion';
import { useRef, useState, type ReactNode } from 'react';
import { IconButton } from './Button';
import { SegmentedControl } from './SegmentedControl';
import type { ThemeMode } from '../theme/useTheme';
import { cn } from '../utils/cn';

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';

export interface NoticeBannerProps {
  tone?: BannerTone;
  title?: ReactNode;
  children: ReactNode;
  action?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const BANNER_ICONS: Record<BannerTone, ReactNode> = {
  info: <Icon name="Info" size={16} />,
  success: <Icon name="CheckCircle2" size={16} />,
  warning: <Icon name="AlertTriangle" size={16} />,
  danger: <Icon name="AlertCircle" size={16} />,
};

export function NoticeBanner({
  tone = 'info',
  title,
  children,
  action,
  onDismiss,
  className,
}: NoticeBannerProps) {
  return (
    <div className={cn('air-banner', `air-banner--${tone}`, className)} role="status">
      <div className="air-banner__main">
        <span className="air-banner__icon" aria-hidden="true">
          {BANNER_ICONS[tone]}
        </span>
        <div>
          {title !== undefined && <div className="air-banner__title">{title}</div>}
          <div>{children}</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flex: 'none' }}>
        {action}
        {onDismiss && (
          <IconButton label="关闭提示" size="sm" variant="ghost" onClick={onDismiss}>
            <Icon name="X" size={14} />
          </IconButton>
        )}
      </div>
    </div>
  );
}

export interface AccordionItem {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  openIds?: readonly string[];
  onOpenChange?: (ids: string[]) => void;
  keepMounted?: boolean;
  defaultOpenIds?: readonly string[];
  multiple?: boolean;
  className?: string;
}

function AccordionPanel({
  open,
  keepMounted,
  children,
}: {
  open: boolean;
  keepMounted?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { present, content } = usePresence(open, ref, children);
  if (!keepMounted && !present) return null;
  return (
    <div ref={ref} className="air-fold" data-open={open} hidden={!present} inert={!open}>
      <div>
        <div className="air-accordion__content">{content}</div>
      </div>
    </div>
  );
}

export function Accordion({
  items,
  openIds: controlled,
  onOpenChange,
  keepMounted,
  defaultOpenIds = [],
  multiple = true,
  className,
}: AccordionProps) {
  const [internal, setInternal] = useState<readonly string[]>(defaultOpenIds);
  const openIds = controlled ?? internal;
  const toggle = (id: string) => {
    const next = openIds.includes(id)
      ? openIds.filter((item) => item !== id)
      : multiple
        ? [...openIds, id]
        : [id];
    if (controlled === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  return (
    <div className={cn('air-accordion', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={cn('air-accordion__item', isOpen && 'air-accordion__item--open')}
          >
            <button
              type="button"
              className="air-accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
            >
              <span>{item.title}</span>
              <Icon name="ChevronDown" size={16} className="air-accordion__chevron" />
            </button>
            <AccordionPanel open={isOpen} keepMounted={keepMounted}>
              {item.content}
            </AccordionPanel>
          </div>
        );
      })}
    </div>
  );
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('air-empty', className)}>
      {icon && <div className="air-empty__icon">{icon}</div>}
      <h4 className="air-empty__title">{title}</h4>
      {description && <p className="air-empty__desc">{description}</p>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

export interface ThemeToggleProps {
  mode: ThemeMode;
  onChange: (mode: ThemeMode) => void;
  systemLabel?: string;
  size?: 'sm' | 'md';
}

export function ThemeToggle({ mode, onChange, systemLabel = '系统', size = 'sm' }: ThemeToggleProps) {
  return (
    <SegmentedControl<ThemeMode>
      ariaLabel="外观模式"
      size={size}
      value={mode}
      onChange={onChange}
      options={[
        { value: 'light', label: '浅色', icon: <Icon name="Sun" size={13} /> },
        { value: 'dark', label: '深色', icon: <Icon name="Moon" size={13} /> },
        { value: 'system', label: systemLabel, icon: <Icon name="Monitor" size={13} /> },
      ]}
    />
  );
}
