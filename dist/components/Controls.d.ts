import { type InputHTMLAttributes, type ReactNode } from 'react';
import { type InputProps } from './Input';
import { type SelectOption } from './Select';
export declare const SearchInput: ({ shortcut, ...props }: InputProps & {
    shortcut?: string;
}) => import("react").JSX.Element;
export interface AutoCompleteProps extends Omit<InputProps, 'value' | 'onChange' | 'type' | 'ref'> {
    value: string;
    options: readonly SelectOption<string>[];
    onChange: (value: string) => void;
    selectionOnly?: boolean;
    maxVisible?: number;
    emptyText?: string;
    filterOption?: (option: SelectOption<string>, query: string) => boolean;
}
export declare const AutoComplete: ({ value, options, onChange, selectionOnly, maxVisible, emptyText, filterOption, disabled, readOnly, ...input }: AutoCompleteProps) => import("react").JSX.Element;
export interface InputNumberProps extends Omit<InputProps, 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'> {
    value: number | null;
    onChange: (value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    precision?: number;
    allowEmpty?: boolean;
    controls?: boolean;
}
export declare const InputNumber: ({ value, onChange, min, max, step, precision, allowEmpty, controls, onClear, disabled, readOnly, ...props }: InputNumberProps) => import("react").JSX.Element;
export declare const Slider: ({ className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) => import("react").JSX.Element;
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    size?: 'sm' | 'md' | number;
    label: ReactNode;
    card?: boolean;
}
export declare const Radio: ({ label, card, size, className, ...props }: RadioProps) => import("react").JSX.Element;
export interface RadioGroupProps<T extends string | number> {
    label: string;
    name?: string;
    size?: 'sm' | 'md';
    value: T;
    options: readonly {
        value: T;
        label: ReactNode;
        disabled?: boolean;
    }[];
    onChange: (value: T) => void;
    disabled?: boolean;
    card?: boolean;
}
export declare function RadioGroup<T extends string | number>({ label, name, value, options, onChange, disabled, card, size, }: RadioGroupProps<T>): import("react").JSX.Element;
