import type { ReactNode } from 'react';
export interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: ReactNode;
    disabled?: boolean;
    className?: string;
}
export declare function Switch({ checked, onChange, label, disabled, className }: SwitchProps): import("react").JSX.Element;
export interface CheckboxProps {
    indeterminate?: boolean;
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: ReactNode;
    disabled?: boolean;
    className?: string;
}
export declare function Checkbox({ indeterminate, checked, onChange, label, disabled, className, }: CheckboxProps): import("react").JSX.Element;
