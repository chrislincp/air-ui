import { Icon } from './Icon';
import { exitItem } from '../utils/motion';
import {
  type CSSProperties,
  useState,
  type ReactNode,
  type HTMLAttributes,
  type ProgressHTMLAttributes,
} from 'react';
import { cn } from '../utils/cn';
import { Accordion } from './Feedback';

export { Spinner } from './Spinner';

export const Progress = ({
  className,
  label,
  ...props
}: ProgressHTMLAttributes<HTMLProgressElement> & { label?: ReactNode }) => {
  const max = Number(props.max) > 0 ? Number(props.max) : 1;
  const ratio = Math.min(1, Math.max(0, Number(props.value) / max || 0));
  const bar = (
    <progress
      {...props}
      className={cn('air-progress', className)}
      style={{ '--air-progress-value': ratio * 100 + '%', ...props.style } as CSSProperties}
    />
  );
  return label ? (
    <label className="air-progress-label">
      {label}
      {bar}
    </label>
  ) : (
    bar
  );
};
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
  <span
    ref={onRemove ? exitItem : undefined}
    className={cn(
      'air-tag',
      selected && 'air-tag--selected',
      onSelect && 'air-tag--selectable',
      disabled && 'air-tag--disabled',
    )}
  >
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
        <Icon name="X" size={12} />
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
export const Skeleton = ({
  className,
  loading = true,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { loading?: boolean }) =>
  loading ? (
    <div aria-hidden="true" {...props} className={cn('air-skeleton', className)} />
  ) : (
    <div className="air-reveal">{children}</div>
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
