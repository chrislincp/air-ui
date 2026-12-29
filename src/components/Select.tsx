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
import { Check, ChevronDown, X } from 'lucide-react';
import { DropdownPopup } from './DropdownPopup';
import { cn } from '../utils/cn';

export interface SelectOption<Value extends string | number = string> {
  value: Value;
  label: string;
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

export interface SelectProps<Value extends string | number = string> {
  label?: string;
  value: Value | undefined;
  options: readonly SelectOption<Value>[];
  onChange: (value: Value) => void;
  placeholder?: string;
  searchable?: boolean;
  'aria-describedby'?: string;
  filterOption?: (option: SelectOption<Value>, query: string) => boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
}

export function Select<Value extends string | number = string>({
  label = '选择项',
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
  const [active, setActive] = useState(-1);
  const [query, setQuery] = useState('');

  const selectedIndex = options.findIndex((o) => o.value === value);
  const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const unavailable = disabled || options.length === 0;
  const expanded = open && !unavailable;

  const visibleOptions = useMemo(() => {
    const words = searchable ? normalize(query).split(/\s+/).filter(Boolean) : [];
    return words.length === 0
      ? options
      : options.filter((o) => (filterOption ? filterOption(o, query) : matches(o, words)));
  }, [options, query, searchable, filterOption]);

  const activeId = expanded && visibleOptions[active] ? `${id}-${active}` : undefined;
  const showFooter = options.length > 8;

  function close() {
    search.current = { text: '', time: 0 };
    setOpen(false);
    setActive(-1);
    setQuery('');
  }

  function show(index = Math.max(0, selectedIndex)) {
    if (unavailable) return;
    setQuery('');
    setActive(index);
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
      if (!expanded)
        show(
          selectedIndex < 0 && e.key === 'ArrowUp'
            ? options.length - 1
            : Math.max(0, selectedIndex),
        );
      else if (visibleOptions.length > 0) {
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        setActive((cur) => Math.min(visibleOptions.length - 1, Math.max(0, cur + dir)));
      }
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      const index = e.key === 'Home' ? 0 : visibleOptions.length - 1;
      if (expanded) setActive(index);
      else show(index);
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
      if (!visibleOptions.length) return;
      const dir = e.key === 'ArrowDown' ? 1 : -1;
      setActive((cur) =>
        cur < 0 ? 0 : Math.min(visibleOptions.length - 1, Math.max(0, cur + dir)),
      );
    } else if (e.key === 'Enter' && visibleOptions.length > 0) {
      e.preventDefault();
      choose(visibleOptions[active >= 0 ? active : 0]);
    }
  }

  return (
    <>
      <button
        aria-describedby={describedBy}
        aria-haspopup="listbox"
        data-value={String(value ?? '')}
        ref={anchor}
        type="button"
        role="combobox"
        aria-label={label}
        aria-expanded={expanded}
        aria-controls={expanded ? id : undefined}
        aria-activedescendant={activeId}
        disabled={unavailable}
        className={cn('air-select-trigger', className)}
        onClick={() => (expanded ? close() : show())}
        onKeyDown={handleTriggerKey}
      >
        <span className={selectedOption ? undefined : 'air-select-trigger__placeholder'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown size={15} className="air-select-trigger__caret" />
      </button>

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
              autoFocus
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
                  onMouseEnter={() => setActive(idx)}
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
                    {isSelected && <Check size={14} style={{ flex: 'none' }} />}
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

export interface MultiSelectProps<Value extends string | number = string> {
  label?: string;
  values: readonly Value[];
  options: readonly SelectOption<Value>[];
  onChange: (values: Value[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  max?: number;
  maxVisible?: number;
  selectedFirst?: boolean;
  renderTag?: (value: Value, option?: SelectOption<Value>) => ReactNode;
  disabled?: boolean;
  className?: string;
}

export function MultiSelect<Value extends string | number = string>({
  label = '多选项',
  values,
  options,
  onChange,
  placeholder = '搜索并选择多项…',
  searchPlaceholder = '输入名称筛选…',
  emptyText = '没有匹配的选项',
  max,
  maxVisible,
  selectedFirst,
  renderTag,
  disabled = false,
  className,
}: MultiSelectProps<Value>) {
  const id = useId();
  const anchor = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(-1);

  const optionMap = useMemo(() => new Map(options.map((o) => [o.value, o])), [options]);
  const selectedSet = useMemo(() => new Set(values), [values]);
  const [pinned, setPinned] = useState<ReadonlySet<Value>>(new Set());
  function toggleOpen() {
    if (disabled) return;
    if (!open) setPinned(selectedSet);
    setQuery('');
    setActive(-1);
    setOpen(!open);
  }
  const reachedMax = max !== undefined && values.length >= max;

  const filtered = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (words.length) return options.filter((o) => matches(o, words));
    if (!selectedFirst) return options;
    return [...options].sort((a, b) => Number(pinned.has(b.value)) - Number(pinned.has(a.value)));
  }, [options, query, selectedFirst, pinned]);
  const visibleOptions = filtered.slice(0, maxVisible);

  const activeId = open && visibleOptions[active] ? `${id}-${active}` : undefined;
  const showFooter =
    options.length > 8 || max !== undefined || filtered.length > visibleOptions.length;

  function toggle(val: Value) {
    if (disabled || optionMap.get(val)?.disabled) return;
    if (selectedSet.has(val)) {
      onChange(values.filter((v) => v !== val));
    } else if (!reachedMax) {
      onChange([...values, val]);
    }
  }

  return (
    <>
      <div
        ref={anchor}
        role="combobox"
        tabIndex={disabled ? -1 : 0}
        aria-label={label}
        aria-disabled={disabled}
        aria-expanded={open && !disabled}
        aria-controls={open ? id : undefined}
        aria-activedescendant={activeId}
        className={cn('air-select-trigger', className)}
        onClick={toggleOpen}
        onKeyDown={(e) => {
          if (disabled || e.target !== e.currentTarget) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleOpen();
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
      >
        <div className="air-multi-tags">
          {values.length === 0 ? (
            <span className="air-select-trigger__placeholder">{placeholder}</span>
          ) : (
            values.map((val) => {
              const opt = optionMap.get(val);
              return (
                <span key={String(val)} className="air-multi-tag">
                  <span>{renderTag ? renderTag(val, opt) : (opt?.label ?? String(val))}</span>
                  <button
                    type="button"
                    className="air-multi-tag__remove"
                    disabled={disabled || opt?.disabled}
                    aria-label={`移除 ${opt?.label ?? String(val)}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggle(val);
                    }}
                  >
                    <X size={12} />
                  </button>
                </span>
              );
            })
          )}
        </div>
        {values.length > 0 && !disabled && (
          <button
            type="button"
            className="air-multi-tag__remove"
            aria-label="清空全部"
            onClick={(e) => {
              e.stopPropagation();
              onChange(values.filter((val) => optionMap.get(val)?.disabled));
            }}
          >
            <X size={14} />
          </button>
        )}
        <ChevronDown size={15} className="air-select-trigger__caret" />
      </div>

      <DropdownPopup
        open={open && !disabled}
        anchor={anchor}
        id={id}
        activeId={activeId}
        label={label}
        onDismiss={() => {
          setOpen(false);
          setQuery('');
          setActive(-1);
        }}
      >
        <div className="air-dropdown__search">
          <input
            autoFocus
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
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'Backspace' && !query && values.length) {
                toggle(values[values.length - 1]);
                return;
              }
              if (e.key === 'Escape') {
                e.preventDefault();
                setOpen(false);
                anchor.current?.focus();
              } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!visibleOptions.length) return;
                const dir = e.key === 'ArrowDown' ? 1 : -1;
                setActive((cur) =>
                  cur < 0 ? 0 : Math.min(visibleOptions.length - 1, Math.max(0, cur + dir)),
                );
              } else if (e.key === 'Enter' && visibleOptions[active]) {
                e.preventDefault();
                const opt = visibleOptions[active];
                const isSelected = selectedSet.has(opt.value);
                if (!opt.disabled && (isSelected || !reachedMax)) {
                  toggle(opt.value);
                }
              }
            }}
          />
        </div>
        <ScrollableList itemCount={visibleOptions.length}>
          {visibleOptions.length === 0 ? (
            <div className="air-dropdown__empty">{emptyText}</div>
          ) : (
            visibleOptions.map((opt, idx) => {
              const isSelected = selectedSet.has(opt.value);
              const isDisabled = opt.disabled || (!isSelected && reachedMax);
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
                    isSelected && 'air-dropdown__option--selected',
                  )}
                  onMouseEnter={() => setActive(idx)}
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
                    {isSelected && <Check size={14} style={{ flex: 'none' }} />}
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
