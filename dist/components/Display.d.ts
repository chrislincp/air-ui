import { type ReactNode, type HTMLAttributes, type ProgressHTMLAttributes } from 'react';
export { Spinner } from './Spinner';
export declare const Progress: ({ className, label, ...props }: ProgressHTMLAttributes<HTMLProgressElement> & {
    label?: ReactNode;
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
export declare const Skeleton: ({ className, loading, children, ...props }: HTMLAttributes<HTMLDivElement> & {
    loading?: boolean;
}) => import("react").JSX.Element;
export declare const Steps: ({ items, current }: {
    items: readonly ReactNode[];
    current: number;
}) => import("react").JSX.Element;
