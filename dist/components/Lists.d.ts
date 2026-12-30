import { type Key, type ReactNode, type RefObject } from 'react';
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
export declare function ReorderList<T>({ items, itemKey, renderItem, onChange, label, disabled, removable, showMoveButtons, size, }: ReorderListProps<T>): import("react").JSX.Element;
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
export declare const InfiniteScroll: ({ root, hasMore, loading, onLoadMore, count, children, label, rootMargin, }: InfiniteScrollProps) => import("react").JSX.Element;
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
export declare function VirtualList<T>({ items, itemKey, renderItem, height, estimate, overscan, scrollToIndex, label, }: VirtualListProps<T>): import("react").JSX.Element;
