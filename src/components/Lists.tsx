import { Icon } from './Icon';
import { useListMotion } from '../utils/motion';
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Key,
  type ReactNode,
  type RefObject,
} from 'react';
import { Button, IconButton } from './Button';

export interface ReorderListProps<T> {
  items: readonly T[];
  itemKey: (item: T) => Key;
  renderItem: (item: T, index: number) => ReactNode;
  onChange: (items: T[]) => void;
  removable?: boolean;
  showMoveButtons?: boolean;
  size?: 'sm' | 'md';
  disabled?: boolean;
  label: string;
}
export function ReorderList<T>({
  items,
  itemKey,
  renderItem,
  onChange,
  label,
  disabled,
  removable,
  showMoveButtons = true,
  size,
}: ReorderListProps<T>) {
  const list = useListMotion<HTMLOListElement>();
  const [drag, setDrag] = useState<number>();
  const [over, setOver] = useState<number>();
  const canMove = !disabled && items.length > 1;
  const keyboardGrip = !showMoveButtons && canMove;
  const compact = size === 'sm';
  const actionSize = compact ? 'xs' : 'sm';
  function endDrag() {
    setOver(undefined);
    setDrag(undefined);
  }
  function move(from: number, to: number) {
    if (disabled || from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    onChange(next);
  }
  return (
    <ol ref={list} className={compact ? 'air-reorder air-reorder--sm' : 'air-reorder'} aria-label={label}>
      {items.map((item, i) => (
        <li
          key={itemKey(item)}
          data-drag={drag === i}
          data-drop={drag !== undefined && over === i && drag !== i ? (drag < i ? 'after' : 'before') : undefined}
          onDragOver={(e) => {
            if (drag === undefined || disabled) return;
            e.preventDefault();
            setOver(i);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null) && over === i) setOver(undefined);
          }}
          onDrop={(e) => {
            if (drag === undefined) return;
            e.preventDefault();
            move(drag, i);
            endDrag();
          }}
        >
          <span
            draggable={canMove}
            className="air-grip"
            aria-hidden={!keyboardGrip}
            role={keyboardGrip ? 'group' : undefined}
            tabIndex={keyboardGrip ? 0 : undefined}
            aria-label={keyboardGrip ? `第${i + 1}项，按上下方向键排序` : undefined}
            onKeyDown={(e) => {
              if (!keyboardGrip || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
              e.preventDefault();
              move(i, i + (e.key === 'ArrowUp' ? -1 : 1));
            }}
            onDragStart={(e) => {
              e.dataTransfer.setData('text/plain', String(i));
              setDrag(i);
            }}
            onDragEnd={endDrag}
          >
            <Icon name="GripVertical" size={15} />
          </span>
          <div>{renderItem(item, i)}</div>
          {showMoveButtons && (
            <>
              <IconButton
                size={actionSize}
                label={'上移第' + (i + 1) + '项'}
                disabled={disabled || !i}
                onClick={() => move(i, i - 1)}
              >
                <Icon name="ArrowUp" size={14} />
              </IconButton>
              <IconButton
                size={actionSize}
                label={'下移第' + (i + 1) + '项'}
                disabled={disabled || i === items.length - 1}
                onClick={() => move(i, i + 1)}
              >
                <Icon name="ArrowDown" size={14} />
              </IconButton>
            </>
          )}
          {removable && (
            <IconButton
              size={actionSize}
              variant={compact ? 'danger-ghost' : 'ghost'}
              label={'移除第' + (i + 1) + '项'}
              disabled={disabled}
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
            >
              <Icon name="X" size={14} />
            </IconButton>
          )}
        </li>
      ))}
    </ol>
  );
}

export interface InfiniteScrollProps {
  root?: RefObject<HTMLElement | null>;
  hasMore: boolean;
  loading?: boolean;
  onLoadMore: () => void;
  count: number;
  children?: ReactNode;
  label?: ReactNode;
  rootMargin?: string;
}
export const InfiniteScroll = ({
  root,
  hasMore,
  loading,
  onLoadMore,
  count,
  children,
  label = '显示更多',
  rootMargin = '160px',
}: InfiniteScrollProps) => {
  const sentinel = useRef<HTMLDivElement>(null);
  const callback = useRef(onLoadMore);
  useLayoutEffect(() => {
    callback.current = onLoadMore;
  });
  useEffect(() => {
    if (!hasMore || loading || !sentinel.current || typeof IntersectionObserver === 'undefined')
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          callback.current();
        }
      },
      { root: root?.current, rootMargin },
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [root, rootMargin, hasMore, loading, count]);
  return (
    <>
      {children}
      {hasMore && (
        <div ref={sentinel} className="air-more">
          <Button size="sm" loading={loading} onClick={onLoadMore}>
            {label}
          </Button>
        </div>
      )}
    </>
  );
};

export interface VirtualListProps<T> {
  items: readonly T[];
  itemKey: (item: T) => Key;
  renderItem: (item: T, index: number) => ReactNode;
  height: number;
  estimate?: number;
  overscan?: number;
  scrollToIndex?: number;
  label: string;
}
function rowAt(offsets: number[], top: number) {
  let low = 0,
    high = offsets.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >>> 1;
    if (offsets[mid] <= top) low = mid;
    else high = mid - 1;
  }
  return low;
}
export function VirtualList<T>({
  items,
  itemKey,
  renderItem,
  height,
  estimate = 44,
  overscan = 3,
  scrollToIndex,
  label,
}: VirtualListProps<T>) {
  const viewport = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState(0);
  const [sizes, setSizes] = useState<Map<Key, number>>(new Map());
  const keys = useMemo(() => items.map(itemKey), [items, itemKey]);
  const offsets = useMemo(() => {
    const offsets = [0];
    for (const key of keys)
      offsets.push(offsets[offsets.length - 1] + (sizes.get(key) ?? estimate));
    return offsets;
  }, [keys, sizes, estimate]);
  const start = Math.max(0, rowAt(offsets, scroll) - overscan);
  const end = Math.min(items.length, rowAt(offsets, scroll + height) + 1 + overscan);
  const previous = useRef({ offsets, keys, index: undefined as number | undefined });
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const last = previous.current;
    const index =
      scrollToIndex !== undefined && keys[scrollToIndex] !== undefined ? scrollToIndex : undefined;
    if (index !== undefined && index !== last.index) {
      el.scrollTop = offsets[index];
    } else if (last.offsets !== offsets) {
      // Preserve the visible row when measuring preceding rows, even after a jump.
      const anchor = rowAt(last.offsets, el.scrollTop);
      if (keys[anchor] !== undefined && keys[anchor] === last.keys[anchor]) {
        el.scrollTop += offsets[anchor] - last.offsets[anchor];
      }
    }
    previous.current = { offsets, keys, index };
    setScroll(el.scrollTop);
  }, [scrollToIndex, offsets, keys]);
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      setSizes((previous) => {
        let next = previous;
        for (const entry of entries) {
          const key = keys[Number((entry.target as HTMLElement).dataset.index)];
          const size = entry.target.getBoundingClientRect().height;
          if (size > 0 && size !== previous.get(key)) {
            if (next === previous) next = new Map(previous);
            next.set(key, size);
          }
        }
        return next;
      });
    });
    el.querySelectorAll(':scope > div > [data-index]').forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [keys, start, end]);
  return (
    <div
      role="list"
      className="air-virtual-list"
      aria-label={label}
      ref={viewport}
      style={{ height, overflow: 'auto', overflowAnchor: 'none' }}
      onScroll={(e) => setScroll(e.currentTarget.scrollTop)}
    >
      <div style={{ height: offsets[items.length], position: 'relative' }}>
        {items.slice(start, end).map((item, i) => {
          const index = start + i;
          return (
            <div
              key={keys[index]}
              role="listitem"
              aria-posinset={index + 1}
              aria-setsize={items.length}
              data-index={index}
              style={{
                position: 'absolute',
                top: offsets[index],
                width: '100%',
                display: 'flow-root',
              }}
            >
              {renderItem(item, index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
