import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost' | 'danger' | 'danger-soft' | 'danger-ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';
interface ButtonStyleProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}
export interface NativeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleProps {
    ref?: React.Ref<HTMLButtonElement>;
}
export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonStyleProps {
    ref?: React.Ref<HTMLAnchorElement>;
    disabled?: boolean;
}
type IconMode = {
    iconOnly?: false;
} | {
    iconOnly: true;
    'aria-label': string;
};
type ButtonAction = NativeButtonProps & IconMode & {
    href?: never;
};
type ButtonLink = LinkButtonProps & IconMode & {
    href: string | undefined;
};
export type ButtonProps = ButtonAction | ButtonLink;
export declare function Button(props: ButtonAction): React.JSX.Element;
export declare function Button(props: ButtonLink): React.JSX.Element;
export declare function Button(props: ButtonProps): React.JSX.Element;
export interface IconButtonProps extends NativeButtonProps {
    label: string;
}
export declare function IconButton({ label, variant, title, ...props }: IconButtonProps): import("react").JSX.Element;
export declare function LinkButton(props: LinkButtonProps): import("react").JSX.Element;
export {};
