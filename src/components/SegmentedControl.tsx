import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface SegmentOption<T extends string | number> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string | number> {
  value: T;
  options: readonly SegmentOption<T>[];
  onChange: (value: T) => void;
  size?: 'sm' | 'md';
  className?: string;
  ariaLabel?: string;
}

export function SegmentedControl<T extends string | number>({
  value,
  options,
  onChange,
  size = 'md',
  className,
  ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn('air-segmented', size === 'sm' && 'air-segmented--sm', className)}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            disabled={opt.disabled}
            onClick={() => onChange(opt.value)}
            className={cn('air-segmented__item', active && 'air-segmented__item--active')}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface TabItem<T extends string> {
  value: T;
  label: ReactNode;
  badge?: ReactNode;
  icon?: ReactNode;
}

export interface TabsProps<T extends string> {
  value: T;
  items: readonly TabItem<T>[];
  ariaLabel?: string;
  onChange: (value: T) => void;
  className?: string;
}

export function Tabs<T extends string>({
  value,
  items,
  onChange,
  className,
  ariaLabel,
}: TabsProps<T>) {
  return (
    <div role="tablist" aria-label={ariaLabel} className={cn('air-tabs', className)}>
      {items.map((item, index) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onKeyDown={(event) => {
              const keys: Record<string, number> = {
                Home: 0,
                End: items.length - 1,
                ArrowLeft: (index + items.length - 1) % items.length,
                ArrowRight: (index + 1) % items.length,
              };
              const next = keys[event.key];
              if (next === undefined) return;
              event.preventDefault();
              onChange(items[next].value);
              event.currentTarget.parentElement?.querySelectorAll('button')[next]?.focus();
            }}
            onClick={() => onChange(item.value)}
            className={cn('air-tabs__item', active && 'air-tabs__item--active')}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge}
          </button>
        );
      })}
    </div>
  );
}
