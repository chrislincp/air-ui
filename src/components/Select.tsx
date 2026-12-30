import { Icon } from './Icon';
import { exitItem } from '../utils/motion';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { DropdownPopup } from './DropdownPopup';
import { cn } from '../utils/cn';
import { Spinner } from './Spinner';

export interface SelectOption<Value extends string | number = string> {
  value: Value;
  label: string;
  icon?: ReactNode;
  hint?: string;
  keywords?: readonly string[];
  disabled?: boolean;
}

function normalize(text: string): string {
  return text.normalize('NFKC').toLowerCase().trim();
}

export function matches<V extends string | number>(
  option: SelectOption<V>,
  words: string[],
): boolean {
  if (words.length === 0) return true;
  const hay = [option.label, option.hint ?? '', ...(option.keywords ?? [])]
    .map(normalize)
    .join(' ');
  return words.every((w) => hay.includes(w));
}

function ScrollableList({ itemCount, children }: { itemCount: number; children: ReactNode }) {
  const listRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const syncShadows = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setCanScrollUp(el.scrollTop > 2);
    setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 2);
  }, []);

  useEffect(() => {
    syncShadows();
    const el = listRef.current;
    if (!el) return;
    const ro = new ResizeObserver(syncShadows);
    ro.observe(el);
    return () => ro.disconnect();
  }, [itemCount, syncShadows]);

  return (
    <div
      className="air-dropdown__list-wrap"
      data-scroll-top={canScrollUp ? 'true' : undefined}
      data-scroll-bottom={canScrollDown ? 'true' : undefined}
    >
      <div ref={listRef} className="air-dropdown__list" onScroll={syncShadows}>
        {children}
      </div>
    </div>
  );
}

interface ChoiceProps<Value extends string | number> {
  id?: string;
  label?: string;
  options: readonly SelectOption<Value>[];
  placeholder?: string;
  searchable?: boolean;
  'aria-describedby'?: string;
  filterOption?: (option: SelectOption<Value>, query: string) => boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  loading?: boolean;
  invalid?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export interface SelectProps<Value extends string | number = string> extends ChoiceProps<Value> {
  value: Value | undefined;
  onChange: (value: Value) => void;
  onClear?: () => void;
}

export function useOptionCursor<V extends string | number>(
  options: readonly SelectOption<V>[],
  blocked: (option: SelectOption<V>) => boolean,
) {
  const [cursor, setActive] = useState(-1);
  const active =
    cursor < 0 || (options[cursor] && !blocked(options[cursor]))
      ? cursor
      : options.findIndex((option) => !blocked(option));
  function move(key: string) {
    const step = key === 'ArrowUp' || key === 'End' ? -1 : 1;
    const edge = step === 1 ? 0 : options.length - 1;
    const start = active < 0 || key === 'Home' || key === 'End' ? edge : active + step;
    for (let i = start; i >= 0 && i < options.length; i += step) {
      if (!blocked(options[i])) {
        setActive(i);
        break;
      }
    }
  }
  return { active, setActive, move };
}

export function filterOptions<V extends string | number>(
  options: readonly SelectOption<V>[],
  query: string,
  filter?: ChoiceProps<V>['filterOption'],
) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return words.length
    ? options.filter((o) => (filter ? filter(o, query) : matches(o, words)))
    : options;
}

export function Select<Value extends string | number = string>({
  label = '选择项',
  id: triggerId,
  onClear,
  loading = false,
  invalid = false,
  size = 'md',
  value,
  options,
  onChange,
  placeholder = '请选择…',
  'aria-describedby': describedBy,
  filterOption,
  searchable = false,
  searchPlaceholder = '搜索关键词…',
  emptyText = '没有匹配的选项',
  disabled = false,
  className,
}: SelectProps<Value>) {
  const id = useId();
  const search = useRef({ text: '', time: 0 });
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const unavailable = disabled || loading || options.length === 0;
  const expanded = open && !unavailable;

  useEffect(() => {
    if (unavailable) close();
  }, [unavailable]);

  const visibleOptions = useMemo(
    () => filterOptions(options, searchable ? query : '', filterOption),
    [options, query, searchable, filterOption],
  );
  const { active, setActive, move } = useOptionCursor(
    visibleOptions,
    (option) => !!option.disabled,
  );
  const activeId = expanded && visibleOptions[active] ? `${id}-${active}` : undefined;
  const showFooter = options.length > 8;

  function close() {
    search.current = { text: '', time: 0 };
    setOpen(false);
    setActive(-1);
    setQuery('');
  }

  function show(index = Math.max(0, selectedIndex), reverse = false) {
    if (unavailable) return;
    setQuery('');
    if (reverse) {
      let last = options.length - 1;
      while (last >= 0 && options[last].disabled) last--;
      setActive(last);
    } else setActive(index);
    setOpen(true);
  }

  function choose(option: SelectOption<Value> | undefined) {
    if (!option || option.disabled) return;
    close();
    anchor.current?.focus({ preventScroll: true });
    if (option.value !== value) onChange(option.value);
  }

  function handleTriggerKey(e: KeyboardEvent<HTMLButtonElement>) {
    if (unavailable || e.nativeEvent.isComposing) return;
    if (e.key === 'Escape' && expanded) {
      e.preventDefault();
      close();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (expanded) choose(visibleOptions[active]);
      else show();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!expanded) show(Math.max(0, selectedIndex), selectedIndex < 0 && e.key === 'ArrowUp');
      else move(e.key);
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      if (expanded) move(e.key);
      else show(0, e.key === 'End');
    }
    if (e.defaultPrevented) return;
    if (e.key.length !== 1 || e.altKey || e.ctrlKey || e.metaKey) return;
    const now = performance.now();
    const key = e.key.normalize('NFKC').toLowerCase();
    const prefix = now - search.current.time < 700 ? search.current.text : '';
    const repeating = prefix !== '' && [...prefix].every((c) => c === key);
    const term = repeating ? key : prefix + key;
    const start = (expanded ? active : selectedIndex) + (prefix && !repeating ? 0 : 1);
    search.current = { text: term, time: now };
    for (let offset = 0; offset < options.length; offset++) {
      const idx = (start + offset + options.length) % options.length;
      if (
        !options[idx].disabled &&
        options[idx].label.normalize('NFKC').toLowerCase().startsWith(term)
      ) {
        e.preventDefault();
        show(idx);
        break;
      }
    }
  }

  function handleSearchKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      anchor.current?.focus({ preventScroll: true });
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(e.key);
    } else if (e.key === 'Enter' && visibleOptions.length > 0) {
      e.preventDefault();
      choose(visibleOptions[active]);
    }
  }

  const canClear = value != null && (value !== '' || !!selectedOption) && !disabled && !loading;
  const trigger = (
    <button
      aria-invalid={invalid || undefined}
      aria-busy={loading || undefined}
      aria-describedby={describedBy}
      aria-haspopup="listbox"
      data-value={String(value ?? '')}
      id={triggerId}
      ref={anchor}
      type="button"
      role="combobox"
      aria-label={label}
      aria-expanded={expanded}
      aria-controls={expanded ? id : undefined}
      aria-activedescendant={activeId}
      disabled={unavailable}
      className={cn(
        'air-select-trigger',
        size === 'sm' && 'air-select-trigger--sm',
        !onClear && className,
      )}
      onClick={() => (expanded ? close() : show())}
      onKeyDown={handleTriggerKey}
    >
      <span className={selectedOption ? undefined : 'air-select-trigger__placeholder'}>
        {selectedOption?.icon && <span className="air-select-icon">{selectedOption.icon}</span>}
        {selectedOption ? selectedOption.label : placeholder}
      </span>
      {loading ? (
        <Spinner size={14} label="" />
      ) : (
        <Icon name="ChevronDown" size={15} className="air-select-trigger__caret" />
      )}
    </button>
  );
  return (
    <>
      {onClear ? (
        <div className={cn('air-select-clearable', className)}>
          {trigger}
          {canClear && (
            <button
              type="button"
              aria-label={'清空' + label}
              className="air-inline-action"
              onClick={() => {
                close();
                anchor.current?.focus();
                onClear();
              }}
            >
              <Icon name="X" size={14} />
            </button>
          )}
        </div>
      ) : (
        trigger
      )}

      <DropdownPopup
        open={expanded}
        anchor={anchor}
        id={id}
        activeId={activeId}
        label={label}
        onDismiss={close}
      >
        {searchable && (
          <div className="air-dropdown__search">
            <input
              type="search"
              aria-label={'筛选' + label}
              aria-controls={id}
              aria-activedescendant={activeId}
              value={query}
              placeholder={searchPlaceholder}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={handleSearchKey}
            />
          </div>
        )}
        <ScrollableList itemCount={visibleOptions.length}>
          {visibleOptions.length === 0 ? (
            <div className="air-dropdown__empty">{emptyText}</div>
          ) : (
            visibleOptions.map((opt, idx) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={String(opt.value)}
                  id={`${id}-${idx}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  data-value={String(opt.value)}
                  disabled={opt.disabled}
                  aria-selected={isSelected}
                  data-active={idx === active ? 'true' : undefined}
                  className={cn(
                    'air-dropdown__option',
                    isSelected && 'air-dropdown__option--selected',
                  )}
                  onMouseEnter={() => !opt.disabled && setActive(idx)}
                  onMouseDown={(e) => {
                    if (e.button !== 0) return;
                    e.preventDefault();
                    choose(opt);
                  }}
                  onClick={(e) => {
                    if (e.detail === 0) choose(opt);
                  }}
                >
                  <span className="air-dropdown__option-main">
                    {isSelected && <Icon name="Check" size={14} />}
                    {opt.icon}
                    <span className="air-dropdown__option-label">{opt.label}</span>
                  </span>
                  {opt.hint && <span className="air-dropdown__option-hint">{opt.hint}</span>}
                </button>
              );
            })
          )}
        </ScrollableList>
        {showFooter && (
          <div className="air-dropdown__footer">
            <span>
              {query.trim()
                ? `匹配 ${visibleOptions.length} / ${options.length} 项`
                : `共 ${options.length} 项`}
            </span>
            <span>↑↓ 切换 · Enter 确认</span>
          </div>
        )}
      </DropdownPopup>
    </>
  );
}

export interface MultiSelectProps<
  Value extends string | number = string,
> extends ChoiceProps<Value> {
  values: readonly Value[];
  onChange: (values: Value[]) => void;
  max?: number;
  maxVisible?: number;
  maxTagCount?: number;
  removable?: boolean;
  clearable?: boolean;
  selectedFirst?: boolean;
  hintPosition?: 'end' | 'below';
  renderTag?: (value: Value, option?: SelectOption<Value>) => ReactNode;
}

export function MultiSelect<Value extends string | number = string>({
  label = '多选项',
  id: triggerId,
  'aria-describedby': describedBy,
  searchable = true,
  filterOption,
  loading = false,
  invalid = false,
  size = 'md',
  maxTagCount,
  removable = true,
  clearable = true,
  values,
  options,
  onChange,
  placeholder = '搜索并选择多项…',
  searchPlaceholder = '输入名称筛选…',
  emptyText = '没有匹配的选项',
  max,
  maxVisible,
  selectedFirst,
  hintPosition,
  renderTag,
  disabled = false,
  className,
}: MultiSelectProps<Value>) {
  const id = useId();
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const optionMap = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
  const selectedSet = useMemo(() => new Set(values), [values]);
  const [pinned, setPinned] = useState<ReadonlySet<Value>>(new Set());
  const unavailable = disabled || loading;
  const expanded = open && !unavailable;
  const reachedMax = max !== undefined && values.length >= max;
  const tags = values.slice(0, maxTagCount === undefined ? undefined : Math.max(0, maxTagCount));
  const filtered = useMemo(() => {
    if (searchable && query.trim()) return filterOptions(options, query, filterOption);
    if (!selectedFirst) return options;
    return [...options].sort((a, b) => Number(pinned.has(b.value)) - Number(pinned.has(a.value)));
  }, [options, query, searchable, filterOption, selectedFirst, pinned]);
  const visibleOptions = filtered.slice(0, maxVisible);
  const blocked = (option: SelectOption<Value>) =>
    !!option.disabled || (reachedMax && !selectedSet.has(option.value));
  const { active, setActive, move } = useOptionCursor(visibleOptions, blocked);
  const activeId = expanded && visibleOptions[active] ? `${id}-${active}` : undefined;
  function close() {
    setOpen(false);
    setQuery('');
    setActive(-1);
  }
  useEffect(() => {
    if (unavailable) close();
  }, [unavailable]);
  function toggleOpen() {
    if (unavailable) return;
    if (open) return close();
    setPinned(selectedSet);
    setOpen(true);
    setActive(searchable ? -1 : 0);
  }
  function navigate(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing || unavailable) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      anchor.current?.focus();
    } else if (
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown' ||
      (!searchable && (e.key === 'Home' || e.key === 'End'))
    ) {
      e.preventDefault();
      move(e.key);
    } else if (e.key === 'Enter' || (!searchable && e.key === ' ')) {
      e.preventDefault();
      if (visibleOptions[active]) toggle(visibleOptions[active].value);
    } else if (e.key === 'Backspace' && removable && !query && values.length) {
      e.preventDefault();
      toggle(values[values.length - 1]);
    }
  }
  const showFooter =
    options.length > 8 || max !== undefined || filtered.length > visibleOptions.length;

  function toggle(val: Value) {
    if (unavailable || optionMap.get(val)?.disabled) return;
    if (selectedSet.has(val)) {
      onChange(values.filter((v) => v !== val));
    } else if (!reachedMax) {
      onChange([...values, val]);
    }
  }

  return (
    <>
      <div
        id={triggerId}
        ref={anchor}
        role="combobox"
        tabIndex={unavailable ? -1 : 0}
        aria-busy={loading || undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        aria-label={label}
        aria-disabled={unavailable}
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        aria-activedescendant={activeId}
        className={cn('air-select-trigger', size === 'sm' && 'air-select-trigger--sm', className)}
        onClick={toggleOpen}
        onKeyDown={(e) => {
          if (unavailable || e.target !== e.currentTarget || e.nativeEvent.isComposing) return;
          if (expanded) return navigate(e);
          if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault();
            toggleOpen();
          }
        }}
      >
        <div className="air-multi-tags">
          {values.length === 0 ? (
            <span className="air-select-trigger__placeholder">{placeholder}</span>
          ) : (
            tags.map((val) => {
              const opt = optionMap.get(val);
              return (
                <span key={String(val)} ref={exitItem} className="air-multi-tag">
                  <span>{renderTag ? renderTag(val, opt) : (opt?.label ?? String(val))}</span>
                  {removable && (
                    <button
                      type="button"
                      className="air-multi-tag__remove"
                      disabled={unavailable || opt?.disabled}
                      aria-label={`移除 ${opt?.label ?? String(val)}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(val);
                      }}
                    >
                      <Icon name="X" size={12} />
                    </button>
                  )}
                </span>
              );
            })
          )}
          {tags.length < values.length && (
            <span ref={exitItem} className="air-multi-tag">
              +{values.length - tags.length}
            </span>
          )}
        </div>
        {clearable && !unavailable && values.some((v) => !optionMap.get(v)?.disabled) && (
          <button
            type="button"
            className="air-multi-tag__remove"
            aria-label="清空全部"
            onClick={(e) => {
              e.stopPropagation();
              onChange(values.filter((val) => optionMap.get(val)?.disabled));
            }}
          >
            <Icon name="X" size={14} />
          </button>
        )}
        {loading ? (
          <Spinner size={14} label="" />
        ) : (
          <Icon name="ChevronDown" size={15} className="air-select-trigger__caret" />
        )}
      </div>

      <DropdownPopup
        open={expanded}
        anchor={anchor}
        id={id}
        activeId={activeId}
        label={label}
        multiple
        onDismiss={close}
      >
        {searchable && (
          <div className="air-dropdown__search">
            <input
              aria-controls={id}
              aria-activedescendant={activeId}
              aria-label={'筛选' + label}
              value={query}
              placeholder={
                max !== undefined
                  ? `${searchPlaceholder}（已选 ${values.length}/${max}）`
                  : searchPlaceholder
              }
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={navigate}
            />
          </div>
        )}
        <ScrollableList itemCount={visibleOptions.length}>
          {visibleOptions.length === 0 ? (
            <div className="air-dropdown__empty">{emptyText}</div>
          ) : (
            visibleOptions.map((opt, idx) => {
              const isSelected = selectedSet.has(opt.value);
              const isDisabled = blocked(opt);
              return (
                <button
                  key={String(opt.value)}
                  id={`${id}-${idx}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  data-value={String(opt.value)}
                  disabled={isDisabled}
                  aria-selected={isSelected}
                  data-active={idx === active ? 'true' : undefined}
                  className={cn(
                    'air-dropdown__option',
                    hintPosition === 'below' && 'air-dropdown__option--stacked',
                    isSelected && 'air-dropdown__option--selected',
                  )}
                  onMouseEnter={() => !isDisabled && setActive(idx)}
                  onClick={(e) => {
                    if (e.detail === 0 && !isDisabled) toggle(opt.value);
                  }}
                  onMouseDown={(e) => {
                    if (e.button !== 0 || isDisabled) return;
                    e.preventDefault();
                    toggle(opt.value);
                  }}
                >
                  <span className="air-dropdown__option-main">
                    {isSelected && <Icon name="Check" size={14} />}
                    {opt.icon}
                    <span className="air-dropdown__option-label">{opt.label}</span>
                  </span>
                  {opt.hint && <span className="air-dropdown__option-hint">{opt.hint}</span>}
                </button>
              );
            })
          )}
        </ScrollableList>
        {showFooter && (
          <div className="air-dropdown__footer">
            <span>
              {filtered.length > visibleOptions.length
                ? `显示前 ${visibleOptions.length} / ${filtered.length} 项`
                : `共 ${filtered.length} 项`}
            </span>
            <span>
              {max !== undefined ? `已选 ${values.length} / ${max}` : `已选 ${values.length} 项`}
            </span>
          </div>
        )}
      </DropdownPopup>
    </>
  );
}
