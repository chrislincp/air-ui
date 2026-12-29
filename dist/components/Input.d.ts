import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
export interface FieldProps {
    label?: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    required?: boolean;
    htmlFor?: string;
    className?: string;
    children: ReactNode;
}
export declare function Field({ label, hint, error, required, htmlFor, className, children }: FieldProps): import("react").JSX.Element;
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    ref?: React.Ref<HTMLInputElement>;
    size?: 'sm' | 'md';
    invalid?: boolean;
    onClear?: () => void;
    showPasswordToggle?: boolean;
    leftSlot?: ReactNode;
    rightSlot?: ReactNode;
    containerClassName?: string;
}
export declare function Input({ ref, size, invalid, onClear, showPasswordToggle, type, leftSlot, rightSlot, disabled, className, containerClassName, ...props }: InputProps): import("react").JSX.Element;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    invalid?: boolean;
}
export declare function Textarea({ invalid, className, ...props }: TextareaProps): import("react").JSX.Element;
