import { type Key, type ReactNode, type TableHTMLAttributes } from 'react';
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
} & (TableData<T> | {
    [K in keyof TableData<T>]?: never;
});
export declare function Table<T>({ compact, sticky, loading, className, children, ...props }: TableProps<T>): import("react").JSX.Element;
export {};
