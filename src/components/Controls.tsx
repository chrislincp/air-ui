import { Icon } from './Icon';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Input, type InputProps } from './Input';
import { DropdownPopup } from './DropdownPopup';
import { filterOptions, useOptionCursor, type SelectOption } from './Select';
import { cn } from '../utils/cn';

export const SearchInput = ({ shortcut, ...props }: InputProps & { shortcut?: string }) => {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!shortcut) return;
    function focus(event: KeyboardEvent) {
      if (
        event.key !== shortcut ||
        event.isComposing ||
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest('input,textarea,select,[contenteditable=true]')
      )
        return;
      const field = host.current?.querySelector('input');
      if (!field || field.disabled || !field.getClientRects().length) return;
      const dialog = 'dialog[open], [role="dialog"]:not([aria-hidden="true"])';
      if (document.querySelector(dialog) && !field.closest(dialog)) return;
      event.preventDefault();
      field.focus();
    }
    document.addEventListener('keydown', focus);
    return () => document.removeEventListener('keydown', focus);
  }, [shortcut]);
  const input = (
    <Input
      type="search"
      leftSlot={<Icon name="Search" size={15} />}
      rightSlot={shortcut && <kbd className="air-kbd">{shortcut}</kbd>}
      {...props}
    />
  );
  return shortcut ? <div ref={host}>{input}</div> : input;
};

export interface AutoCompleteProps extends Omit<InputProps, 'value' | 'onChange' | 'type' | 'ref'> {
  value: string;
  options: readonly SelectOption<string>[];
  onChange: (value: string) => void;
  selectionOnly?: boolean;
  maxVisible?: number;
  emptyText?: string;
  filterOption?: (option: SelectOption<string>, query: string) => boolean;
}

export const AutoComplete = ({
  value,
  options,
  onChange,
  selectionOnly,
  maxVisible = 80,
  emptyText = '没有匹配的选项',
  filterOption,
  disabled,
  readOnly,
  ...input
}: AutoCompleteProps) => {
  const id = useId();
  const anchor = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState<string | null>(null);
  const open = query !== null && !disabled && !readOnly;
  useEffect(() => {
    if (disabled || readOnly) close();
  }, [disabled, readOnly]);
  const selected = options.find((o) => o.value === value);
  const results = open ? filterOptions(options, query, filterOption).slice(0, maxVisible) : [];
  const { active, setActive, move } = useOptionCursor(results, (option) => !!option.disabled);
  const activeId = results[active] ? id + '-' + active : undefined;
  function show() {
    if (open || disabled || readOnly) return;
    setQuery(selectionOnly && selected ? '' : value);
    setActive(-1);
  }
  function close() {
    setQuery(null);
    setActive(-1);
  }
  function choose(option?: SelectOption<string>) {
    if (!option || option.disabled) return;
    onChange(option.value);
    close();
  }
  return (
    <>
      <Input
        {...input}
        ref={anchor}
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        disabled={disabled}
        readOnly={readOnly}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-activedescendant={activeId}
        value={open ? query : (selected?.label ?? value)}
        placeholder={open && selected ? selected.label : input.placeholder}
        onFocus={(e) => {
          input.onFocus?.(e);
          show();
        }}
        onClick={(e) => {
          input.onClick?.(e);
          show();
        }}
        onClear={() => {
          input.onClear?.();
          onChange('');
          setQuery('');
          setActive(-1);
          anchor.current?.focus();
        }}
        onChange={(e) => {
          const text = e.target.value;
          setQuery(text);
          setActive(0);
          if (!selectionOnly) onChange(text);
        }}
        onKeyDown={(e) => {
          input.onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing) return;
          if (e.key === 'Escape' && open) {
            e.preventDefault();
            e.stopPropagation();
            close();
          }
          if (e.key === 'Enter' && open) {
            e.preventDefault();
            choose(active < 0 ? results.find((option) => !option.disabled) : results[active]);
          }
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            show();
            if (open) move(e.key);
            else setActive(0);
          }
        }}
      />
      <DropdownPopup
        open={open}
        anchor={anchor}
        id={id}
        activeId={activeId}
        label={input['aria-label'] ?? input.placeholder ?? '建议'}
        onDismiss={close}
      >
        <div className="air-dropdown__list">
          {results.map((o, i) => (
            <button
              type="button"
              className="air-dropdown__option"
              role="option"
              aria-selected={value === o.value}
              id={id + '-' + i}
              key={o.value}
              disabled={o.disabled}
              tabIndex={-1}
              data-active={i === active}
              onMouseEnter={() => !o.disabled && setActive(i)}
              onClick={() => choose(o)}
            >
              {o.label}
              {o.hint && <small>{o.hint}</small>}
            </button>
          ))}
          {!results.length && <div className="air-dropdown__empty">{emptyText}</div>}
        </div>
      </DropdownPopup>
    </>
  );
};

export interface InputNumberProps extends Omit<
  InputProps,
  'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
> {
  value: number | null;
  onChange: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  allowEmpty?: boolean;
  controls?: boolean;
}
export const InputNumber = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  precision,
  allowEmpty = false,
  controls = true,
  onClear,
  disabled,
  readOnly,
  ...props
}: InputNumberProps) => {
  const [draft, setDraft] = useState<string | null>(null);
  const normalize = (n: number) => {
    const digits = Math.max(0, Math.min(100, precision ?? 12));
    return Math.max(min ?? -Infinity, Math.min(max ?? Infinity, Number(n.toFixed(digits))));
  };
  function adjust(direction: number) {
    if (disabled || readOnly) return;
    const base = draft && Number.isFinite(Number(draft)) ? Number(draft) : (value ?? 0);
    setDraft(null);
    onChange(normalize(base + direction * step));
  }
  const control = (direction: number, limit?: number) => (
    <button
      className="air-inline-action"
      type="button"
      disabled={disabled || readOnly || (limit !== undefined && value === limit && draft === null)}
      aria-label={direction > 0 ? '增加' : '减少'}
      onMouseDown={(e) => e.preventDefault()}
      onClick={() => adjust(direction)}
    >
      {direction > 0 ? '+' : '−'}
    </button>
  );
  return (
    <Input
      {...props}
      type="number"
      value={draft ?? value ?? ''}
      onClear={
        onClear &&
        (() => {
          setDraft(null);
          onClear();
        })
      }
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      readOnly={readOnly}
      leftSlot={controls ? control(-1, min) : props.leftSlot}
      rightSlot={controls ? control(1, max) : props.rightSlot}
      onChange={(e) => {
        const n = e.target.valueAsNumber;
        setDraft(e.target.value);
        if (Number.isFinite(n) && normalize(n) === n) onChange(n);
      }}
      onBlur={(e) => {
        if (draft !== null && !disabled && !readOnly) {
          const next = draft === '' ? (allowEmpty ? null : value) : normalize(Number(draft));
          if (next !== value && (next === null || Number.isFinite(next))) onChange(next);
        }
        setDraft(null);
        props.onBlur?.(e);
      }}
      onKeyDown={(e) => {
        props.onKeyDown?.(e);
        if (e.defaultPrevented || e.nativeEvent.isComposing) return;
        if (e.key === 'Enter') {
          e.preventDefault();
          e.currentTarget.blur();
        }
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          adjust(e.key === 'ArrowUp' ? 1 : -1);
        }
      }}
    />
  );
};

export const Slider = ({
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>) => (
  <input {...props} className={cn('air-slider', className)} type="range" />
);

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  size?: 'sm' | 'md' | number;
  label: ReactNode;
  card?: boolean;
}
export const Radio = ({ label, card, size, className, ...props }: RadioProps) => (
  <label className={cn('air-radio', size === 'sm' && 'air-radio--sm', card && 'air-radio--card', className)}>
    <input {...props} type="radio" size={typeof size === 'number' ? size : undefined} />
    {label}
  </label>
);

export interface RadioGroupProps<T extends string | number> {
  label: string;
  name?: string;
  size?: 'sm' | 'md';
  value: T;
  options: readonly { value: T; label: ReactNode; disabled?: boolean }[];
  onChange: (value: T) => void;
  disabled?: boolean;
  card?: boolean;
}
export function RadioGroup<T extends string | number>({
  label,
  name,
  value,
  options,
  onChange,
  disabled,
  card,
  size,
}: RadioGroupProps<T>) {
  const id = useId();
  return (
    <div className="air-space" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <Radio
          key={o.value}
          name={name ?? id}
          card={card}
          size={size}
          label={o.label}
          value={o.value}
          checked={o.value === value}
          disabled={disabled || o.disabled}
          onChange={() => onChange(o.value)}
        />
      ))}
    </div>
  );
}
