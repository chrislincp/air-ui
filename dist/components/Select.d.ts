import { type ReactNode } from 'react';
export interface SelectOption<Value extends string | number = string> {
    value: Value;
    label: string;
    icon?: ReactNode;
    hint?: string;
    keywords?: readonly string[];
    disabled?: boolean;
}
export declare function matches<V extends string | number>(option: SelectOption<V>, words: string[]): boolean;
interface ChoiceProps<Value extends string | number> {
    id?: string;
    label?: string;
    options: readonly SelectOption<Value>[];
    placeholder?: string;
    searchable?: boolean;
    'aria-describedby'?: string;
    filterOption?: (option: SelectOption<Value>, query: string) => boolean;
    searchPlaceholder?: string;
    emptyText?: string;
    disabled?: boolean;
    loading?: boolean;
    invalid?: boolean;
    size?: 'sm' | 'md';
    className?: string;
}
export interface SelectProps<Value extends string | number = string> extends ChoiceProps<Value> {
    value: Value | undefined;
    onChange: (value: Value) => void;
    onClear?: () => void;
}
export declare function useOptionCursor<V extends string | number>(options: readonly SelectOption<V>[], blocked: (option: SelectOption<V>) => boolean): {
    active: number;
    setActive: import("react").Dispatch<import("react").SetStateAction<number>>;
    move: (key: string) => void;
};
export declare function filterOptions<V extends string | number>(options: readonly SelectOption<V>[], query: string, filter?: ChoiceProps<V>['filterOption']): readonly SelectOption<V>[];
export declare function Select<Value extends string | number = string>({ label, id: triggerId, onClear, loading, invalid, size, value, options, onChange, placeholder, 'aria-describedby': describedBy, filterOption, searchable, searchPlaceholder, emptyText, disabled, className, }: SelectProps<Value>): import("react").JSX.Element;
export interface MultiSelectProps<Value extends string | number = string> extends ChoiceProps<Value> {
    values: readonly Value[];
    onChange: (values: Value[]) => void;
    max?: number;
    maxVisible?: number;
    maxTagCount?: number;
    removable?: boolean;
    clearable?: boolean;
    selectedFirst?: boolean;
    hintPosition?: 'end' | 'below';
    renderTag?: (value: Value, option?: SelectOption<Value>) => ReactNode;
}
export declare function MultiSelect<Value extends string | number = string>({ label, id: triggerId, 'aria-describedby': describedBy, searchable, filterOption, loading, invalid, size, maxTagCount, removable, clearable, values, options, onChange, placeholder, searchPlaceholder, emptyText, max, maxVisible, selectedFirst, hintPosition, renderTag, disabled, className, }: MultiSelectProps<Value>): import("react").JSX.Element;
export {};
