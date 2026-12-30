import { type ComponentPropsWithRef, type ReactNode } from 'react';
export interface SwitchProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'onChange' | 'size' | 'children'> {
    onChange?: (checked: boolean) => void;
    label?: ReactNode;
}
export interface CheckboxProps extends SwitchProps {
    size?: 'sm' | 'md';
    indeterminate?: boolean;
}
export declare function Switch(props: SwitchProps): import("react").JSX.Element;
export declare function Checkbox({ indeterminate, ...props }: CheckboxProps): import("react").JSX.Element;
