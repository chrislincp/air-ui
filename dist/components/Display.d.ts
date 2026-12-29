import { type ReactNode, type HTMLAttributes, type TableHTMLAttributes, type ProgressHTMLAttributes } from 'react';
export declare const Spinner: ({ label, size }: {
    label?: string;
    size?: number;
}) => import("react").JSX.Element;
export declare const Progress: ({ className, label, ...props }: ProgressHTMLAttributes<HTMLProgressElement> & {
    label?: ReactNode;
}) => import("react").JSX.Element;
export declare const Table: ({ compact, sticky, className, ...props }: TableHTMLAttributes<HTMLTableElement> & {
    compact?: boolean;
    sticky?: boolean;
}) => import("react").JSX.Element;
export interface TagProps {
    children: ReactNode;
    selected?: boolean;
    onSelect?: () => void;
    onRemove?: () => void;
    disabled?: boolean;
    removeLabel?: string;
}
export declare const Tag: ({ children, selected, onSelect, onRemove, disabled, removeLabel, }: TagProps) => import("react").JSX.Element;
export declare const Descriptions: ({ items, columns, }: {
    items: readonly {
        label: ReactNode;
        value: ReactNode;
    }[];
    columns?: number;
}) => import("react").JSX.Element;
export declare const Collapse: ({ title, children, open, defaultOpen, onOpenChange, keepMounted, }: {
    title: ReactNode;
    children: ReactNode;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    keepMounted?: boolean;
}) => import("react").JSX.Element;
export declare const Kbd: ({ children, className, ...props }: HTMLAttributes<HTMLElement>) => import("react").JSX.Element;
export declare const Skeleton: ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => import("react").JSX.Element;
export declare const Steps: ({ items, current }: {
    items: readonly ReactNode[];
    current: number;
}) => import("react").JSX.Element;
