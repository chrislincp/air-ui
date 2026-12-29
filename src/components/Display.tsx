import {
  useState,
  type ReactNode,
  type HTMLAttributes,
  type TableHTMLAttributes,
  type ProgressHTMLAttributes,
} from 'react';
import { X } from 'lucide-react';
import { cn } from '../utils/cn';
import { Accordion } from './Feedback';

export const Spinner = ({ label = '加载中', size = 16 }: { label?: string; size?: number }) => (
  <span
    role="status"
    aria-label={label}
    className="air-spinner"
    style={{ width: size, height: size }}
  />
);

export const Progress = ({
  className,
  label,
  ...props
}: ProgressHTMLAttributes<HTMLProgressElement> & { label?: ReactNode }) => {
  const bar = <progress {...props} className={cn('air-progress', className)} />;
  return label ? (
    <label className="air-progress-label">
      {label}
      {bar}
    </label>
  ) : (
    bar
  );
};
export const Table = ({
  compact,
  sticky,
  className,
  ...props
}: TableHTMLAttributes<HTMLTableElement> & { compact?: boolean; sticky?: boolean }) => (
  <div className="air-table-wrap">
    <table
      {...props}
      className={cn(
        'air-table',
        compact && 'air-table--compact',
        sticky && 'air-table--sticky',
        className,
      )}
    />
  </div>
);

export interface TagProps {
  children: ReactNode;
  selected?: boolean;
  onSelect?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  removeLabel?: string;
}
export const Tag = ({
  children,
  selected,
  onSelect,
  onRemove,
  disabled,
  removeLabel,
}: TagProps) => (
  <span className={cn('air-tag', selected && 'air-tag--selected')}>
    {onSelect ? (
      <button type="button" disabled={disabled} aria-pressed={!!selected} onClick={onSelect}>
        {children}
      </button>
    ) : (
      children
    )}
    {onRemove && (
      <button
        type="button"
        aria-label={removeLabel ?? (typeof children === 'string' ? '移除 ' + children : '移除')}
        disabled={disabled}
        onClick={onRemove}
      >
        <X size={12} />
      </button>
    )}
  </span>
);

export const Descriptions = ({
  items,
  columns = 1,
}: {
  items: readonly { label: ReactNode; value: ReactNode }[];
  columns?: number;
}) => (
  <dl
    className="air-descriptions"
    style={{ gridTemplateColumns: 'repeat(' + columns + ', minmax(0,1fr))' }}
  >
    {items.map((item, index) => (
      <div key={index}>
        <dt>{item.label}</dt>
        <dd>{item.value}</dd>
      </div>
    ))}
  </dl>
);

export const Collapse = ({
  title,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  keepMounted = true,
}: {
  title: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  keepMounted?: boolean;
}) => {
  const [internal, setInternal] = useState(defaultOpen);
  return (
    <Accordion
      keepMounted={keepMounted}
      items={[{ id: 'panel', title, content: children }]}
      openIds={(open ?? internal) ? ['panel'] : []}
      onOpenChange={(ids) => {
        setInternal(!!ids.length);
        onOpenChange?.(!!ids.length);
      }}
    />
  );
};
export const Kbd = ({ children, className, ...props }: HTMLAttributes<HTMLElement>) => (
  <kbd {...props} className={cn('air-kbd', className)}>
    {children}
  </kbd>
);
export const Skeleton = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div aria-hidden="true" {...props} className={cn('air-skeleton', className)} />
);
export const Steps = ({ items, current }: { items: readonly ReactNode[]; current: number }) => (
  <ol className="air-steps">
    {items.map((item, i) => (
      <li key={i} aria-current={i === current ? 'step' : undefined} data-done={i < current}>
        {item}
      </li>
    ))}
  </ol>
);
