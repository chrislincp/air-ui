import { Icon } from './Icon';
import { useIndicator } from '../utils/motion';
import { useId, useRef, type ReactNode } from 'react';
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
  const marker = useIndicator('.air-segmented__item--active');
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn('air-segmented', size === 'sm' && 'air-segmented--sm', className)}
    >
      <span className="air-indicator" ref={marker} aria-hidden="true" />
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
  disabled?: boolean;
  closable?: boolean;
  content?: ReactNode;
}

export interface TabsProps<T extends string> {
  value: T;
  items: readonly TabItem<T>[];
  size?: 'sm' | 'md';
  variant?: 'line' | 'segmented';
  ariaLabel?: string;
  onChange: (value: T) => void;
  onClose?: (value: T) => void;
  className?: string;
}

export function Tabs<T extends string>({
  value,
  items,
  onChange,
  onClose,
  size,
  variant,
  className,
  ariaLabel,
}: TabsProps<T>) {
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const segmented = variant === 'segmented';
  const marker = useIndicator('.air-tabs__item--active', !segmented);
  const enabled = items.filter((item) => !item.disabled);
  const selected = enabled.find((item) => item.value === value) ?? enabled[0];
  const hasPanel = items.some((item) => item.content !== undefined);
  function focus(item: TabItem<T>) {
    list.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[items.indexOf(item)]?.focus();
  }
  function close(item: TabItem<T>) {
    if (!onClose || !item.closable || item.disabled) return;
    const index = enabled.indexOf(item);
    const next = item === selected ? (enabled[index + 1] ?? enabled[index - 1]) : selected;
    if (next) {
      focus(next);
      if (item === selected) onChange(next.value);
    }
    onClose(item.value);
  }
  return (
    <>
      <div
        ref={list}
        role="tablist"
        aria-label={ariaLabel}
        className={cn('air-tabs', size === 'sm' && 'air-tabs--sm', segmented && 'air-tabs--segmented', className)}
      >
        <span className="air-indicator" ref={marker} aria-hidden="true" />
        {items.map((item, index) => {
          const active = item === selected;
          const closable = item.closable && onClose;
          return (
            <div role="presentation" key={item.value} className="air-tabs__entry">
              <button
                type="button"
                role="tab"
                disabled={item.disabled}
                id={id + '-' + index}
                aria-controls={hasPanel ? id + '-panel' : undefined}
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onKeyDown={(event) => {
                  if (event.key === 'Delete' && closable) {
                    event.preventDefault();
                    close(item);
                    return;
                  }
                  const current = enabled.indexOf(item);
                  const keys: Record<string, number> = {
                    Home: 0,
                    End: enabled.length - 1,
                    ArrowLeft: (current + enabled.length - 1) % enabled.length,
                    ArrowRight: (current + 1) % enabled.length,
                  };
                  const next = enabled[keys[event.key]];
                  if (!next) return;
                  event.preventDefault();
                  onChange(next.value);
                  focus(next);
                }}
                onClick={() => onChange(item.value)}
                className={cn('air-tabs__item', active && 'air-tabs__item--active')}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge}
              </button>
              {closable && (
                <button
                  type="button"
                  className="air-inline-action"
                  disabled={item.disabled}
                  aria-label={'关闭' + (typeof item.label === 'string' ? item.label : item.value)}
                  onClick={() => close(item)}
                >
                  <Icon name="X" size={13} />
                </button>
              )}
            </div>
          );
        })}
      </div>
      {hasPanel && selected && (
        <div
          key={selected.value}
          role="tabpanel"
          id={id + '-panel'}
          aria-labelledby={id + '-' + items.indexOf(selected)}
          tabIndex={0}
          className="air-tabs__panel"
        >
          {selected.content}
        </div>
      )}
    </>
  );
}
