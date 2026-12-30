import { Icon } from './Icon';
import { Fragment, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { cn } from '../utils/cn';
import { Dialog } from './Dialog';

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  disabled?: boolean;
  hint?: string;
  keywords?: readonly string[];
  icon?: ReactNode;
  action: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  commands?: readonly CommandItem[];
  getResults?: (query: string, commands: readonly CommandItem[]) => readonly CommandItem[];
  placeholder?: string;
  searchLabel?: string;
  className?: string;
  emptyText?: string;
  footer?: ReactNode;
  onClose: () => void;
}

export function CommandPalette({
  open,
  commands = [],
  getResults,
  placeholder = '搜索页面、命令或切换主题…',
  className,
  searchLabel = placeholder,
  emptyText = '没有匹配的命令',
  footer,
  onClose,
}: CommandPaletteProps) {
  const listId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const filtered = useMemo(() => {
    if (!open) return [];
    if (getResults) return getResults(query, commands);
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      [c.label, c.group, c.hint, ...(c.keywords ?? [])].join(' ').toLowerCase().includes(q),
    );
  }, [open, commands, query, getResults]);
  const active =
    filtered[cursor] && !filtered[cursor].disabled
      ? cursor
      : filtered.findIndex((c) => !c.disabled);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setCursor(0);
    }
  }, [open]);
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[data-active="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [active, filtered.length]);

  const run = (cmd?: CommandItem) => {
    if (!cmd || cmd.disabled) return;
    onClose();
    cmd.action();
  };
  return (
    <Dialog
      open={open}
      ariaLabel="快速命令面板"
      initialFocus="input"
      onClose={onClose}
      hideCloseButton
      className={cn('air-cmd-dialog', className)}
      footer={footer}
    >
      <div className="air-cmd__bar">
        <Icon name="Search" size={16} style={{ color: 'var(--air-subtle)', flex: 'none' }} />
        <input
          type="search"
          aria-label={searchLabel}
          aria-controls={listId}
          aria-activedescendant={active < 0 ? undefined : listId + '-' + active}
          className="air-cmd__input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || active < 0) return;
            if (e.key === 'Enter') {
              e.preventDefault();
              run(filtered[active]);
            } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              const step = e.key === 'ArrowDown' ? 1 : -1;
              let index = active;
              do {
                index = (index + step + filtered.length) % filtered.length;
              } while (filtered[index].disabled);
              setCursor(index);
            }
          }}
        />
        <kbd className="air-kbd">Esc</kbd>
      </div>
      <div
        className="air-cmd__list"
        id={listId}
        ref={listRef}
        role="listbox"
        aria-label="快捷指令列表"
      >
        {!filtered.length && <div className="air-dropdown__empty">{emptyText}</div>}
        {filtered.map((cmd, i) => (
          <Fragment key={cmd.id}>
            {cmd.group && cmd.group !== filtered[i - 1]?.group && (
              <div className="air-cmd__group">{cmd.group}</div>
            )}
            <button
              type="button"
              id={listId + '-' + i}
              role="option"
              tabIndex={-1}
              disabled={cmd.disabled}
              aria-selected={i === active}
              data-active={i === active}
              className="air-cmd__item"
              onMouseEnter={() => {
                if (!cmd.disabled) setCursor(i);
              }}
              onClick={() => run(cmd)}
            >
              <span className="air-cmd__item-left">
                {cmd.icon}
                <span>{cmd.label}</span>
              </span>
              {cmd.hint && <span className="air-cmd__hint">{cmd.hint}</span>}
            </button>
          </Fragment>
        ))}
      </div>
    </Dialog>
  );
}
