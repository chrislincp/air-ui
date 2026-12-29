import { useState, type Key, type ReactNode, type TableHTMLAttributes } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Checkbox } from './Switch';
import { cn } from '../utils/cn';
import { Spinner } from './Spinner';

export interface TableColumn<T> {
  key: string;
  title: ReactNode;
  render: (row: T) => ReactNode;
  compare?: (a: T, b: T) => number;
}

export interface TableSort {
  key: string;
  direction: 'asc' | 'desc';
}

interface TableData<T> {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  rowKey: (row: T) => Key;
  selectedKeys?: readonly Key[];
  onSelectionChange?: (keys: Key[]) => void;
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
  emptyText?: ReactNode;
}

export type TableProps<T> = TableHTMLAttributes<HTMLTableElement> & {
  compact?: boolean;
  sticky?: boolean;
  loading?: boolean;
} & (TableData<T> | { [K in keyof TableData<T>]?: never });

export function Table<T>({
  compact,
  sticky,
  loading,
  className,
  children,
  ...props
}: TableProps<T>) {
  const classes = cn(
    'air-table',
    compact && 'air-table--compact',
    sticky && 'air-table--sticky',
    className,
  );
  if (props.rows === undefined) {
    return (
      <div className="air-table-wrap" aria-busy={loading}>
        {loading && (
          <div className="air-table-state">
            <Spinner size={20} />
          </div>
        )}
        <table {...props} className={classes}>
          {children}
        </table>
      </div>
    );
  }
  return <DataTable {...props} loading={loading} className={classes} />;
}

function DataTable<T>({
  rows,
  columns,
  rowKey,
  sort,
  onSortChange,
  selectedKeys,
  onSelectionChange,
  loading,
  emptyText = '暂无数据',
  ...props
}: TableData<T> & TableHTMLAttributes<HTMLTableElement> & { loading?: boolean }) {
  const [localSort, setLocalSort] = useState<TableSort | null>(null);
  const [localKeys, setLocalKeys] = useState<Key[]>([]);
  const order = sort === undefined ? localSort : sort;
  const compare = columns.find((c) => c.key === order?.key)?.compare;
  const visible =
    order && compare
      ? [...rows].sort((a, b) => compare(a, b) * (order.direction === 'asc' ? 1 : -1))
      : rows;
  const selected = new Set(selectedKeys ?? localKeys);
  const keys = visible.map(rowKey);
  const checked = keys.filter((key) => selected.has(key));
  const all = keys.length > 0 && keys.length === checked.length;

  function changeSort(key: string) {
    const next: TableSort | null =
      order?.key !== key
        ? { key, direction: 'asc' }
        : order.direction === 'asc'
          ? { key, direction: 'desc' }
          : null;
    if (sort === undefined) setLocalSort(next);
    onSortChange?.(next);
  }
  function select(next: Key[]) {
    if (selectedKeys === undefined) setLocalKeys(next);
    onSelectionChange?.(next);
  }
  return (
    <div className="air-table-wrap">
      <table {...props} aria-busy={loading}>
        <thead>
          <tr>
            {onSelectionChange && (
              <th scope="col">
                <Checkbox
                  aria-label="全选当前行"
                  checked={all}
                  indeterminate={!all && checked.length > 0}
                  disabled={loading || !keys.length}
                  onChange={(v) => select(v ? keys : [])}
                />
              </th>
            )}
            {columns.map((column) => {
              const direction = order?.key === column.key ? order.direction : undefined;
              const Icon =
                direction === 'asc' ? ArrowUp : direction === 'desc' ? ArrowDown : ArrowUpDown;
              return (
                <th
                  scope="col"
                  key={column.key}
                  aria-sort={
                    direction === 'asc'
                      ? 'ascending'
                      : direction === 'desc'
                        ? 'descending'
                        : undefined
                  }
                >
                  {column.compare ? (
                    <button
                      type="button"
                      className="air-table-sort"
                      disabled={loading}
                      onClick={() => changeSort(column.key)}
                    >
                      {column.title}
                      <Icon size={14} aria-hidden="true" />
                    </button>
                  ) : (
                    column.title
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading || !visible.length ? (
            <tr>
              <td
                className="air-table-state"
                colSpan={columns.length + Number(!!onSelectionChange)}
              >
                {loading ? <Spinner size={20} /> : <span role="status">{emptyText}</span>}
              </td>
            </tr>
          ) : (
            visible.map((row, i) => (
              <tr key={keys[i]} data-selected={selected.has(keys[i]) || undefined}>
                {onSelectionChange && (
                  <td>
                    <Checkbox
                      aria-label={'选择第' + (i + 1) + '行'}
                      checked={selected.has(keys[i])}
                      onChange={(v) =>
                        select(v ? [...checked, keys[i]] : checked.filter((k) => k !== keys[i]))
                      }
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.key}>{c.render(row)}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
