import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from './Button';
export declare const LinkButton: ({ variant, size, className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
}) => import("react").JSX.Element;
type BoxProps = HTMLAttributes<HTMLDivElement>;
export declare const ButtonGroup: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export interface ToggleGroupProps<T extends string | number> {
    label: string;
    options: readonly {
        value: T;
        label: ReactNode;
        disabled?: boolean;
    }[];
    values: readonly T[];
    multiple?: boolean;
    onChange: (values: T[]) => void;
}
export declare function ToggleGroup<T extends string | number>({ label, options, values, multiple, onChange, }: ToggleGroupProps<T>): import("react").JSX.Element;
type RegionProps = HTMLAttributes<HTMLElement>;
export declare const AppShell: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export declare const Sidebar: ({ className, ...props }: RegionProps) => import("react").JSX.Element;
export declare const SidebarHeader: ({ className, ...props }: RegionProps) => import("react").JSX.Element;
export declare const SidebarFooter: ({ className, ...props }: RegionProps) => import("react").JSX.Element;
export declare const NavGroup: ({ className, label, children, ...props }: RegionProps & {
    label: string;
}) => import("react").JSX.Element;
export declare const NavItem: ({ active, icon, badge, children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & {
    active?: boolean;
    icon?: ReactNode;
    badge?: ReactNode;
}) => import("react").JSX.Element;
export declare const Main: ({ className, ...props }: RegionProps) => import("react").JSX.Element;
export declare const PageHeader: ({ className, ...props }: RegionProps) => import("react").JSX.Element;
export declare const PageContent: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export declare const Space: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export declare const Stack: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export declare const Toolbar: ({ className, ...props }: BoxProps) => import("react").JSX.Element;
export declare const Section: ({ className, heading, actions, children, ...props }: RegionProps & {
    heading?: ReactNode;
    actions?: ReactNode;
}) => import("react").JSX.Element;
export declare const Divider: ({ children }: {
    children?: ReactNode;
}) => import("react").JSX.Element;
export {};
