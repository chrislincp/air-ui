import { type ReactNode } from 'react';
export interface SegmentOption<T extends string | number> {
    value: T;
    label: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
}
export interface SegmentedControlProps<T extends string | number> {
    value: T;
    options: readonly SegmentOption<T>[];
    onChange: (value: T) => void;
    size?: 'sm' | 'md';
    className?: string;
    ariaLabel?: string;
}
export declare function SegmentedControl<T extends string | number>({ value, options, onChange, size, className, ariaLabel, }: SegmentedControlProps<T>): import("react").JSX.Element;
export interface TabItem<T extends string> {
    value: T;
    label: ReactNode;
    badge?: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    closable?: boolean;
    content?: ReactNode;
}
export interface TabsProps<T extends string> {
    value: T;
    items: readonly TabItem<T>[];
    size?: 'sm' | 'md';
    variant?: 'line' | 'segmented';
    ariaLabel?: string;
    onChange: (value: T) => void;
    onClose?: (value: T) => void;
    className?: string;
}
export declare function Tabs<T extends string>({ value, items, onChange, onClose, size, variant, className, ariaLabel, }: TabsProps<T>): import("react").JSX.Element;
