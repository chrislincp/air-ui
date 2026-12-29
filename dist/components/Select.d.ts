import { type ReactNode } from 'react';
export interface SelectOption<Value extends string | number = string> {
    value: Value;
    label: string;
    hint?: string;
    keywords?: readonly string[];
    disabled?: boolean;
}
export declare function matches<V extends string | number>(option: SelectOption<V>, words: string[]): boolean;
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
export declare function Select<Value extends string | number = string>({ label, value, options, onChange, placeholder, 'aria-describedby': describedBy, filterOption, searchable, searchPlaceholder, emptyText, disabled, className, }: SelectProps<Value>): import("react").JSX.Element;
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
export declare function MultiSelect<Value extends string | number = string>({ label, values, options, onChange, placeholder, searchPlaceholder, emptyText, max, maxVisible, selectedFirst, renderTag, disabled, className, }: MultiSelectProps<Value>): import("react").JSX.Element;
