import { type ReactNode } from 'react';
import { type NativeButtonProps } from './Button';
import { type DialogProps } from './Dialog';
import { type DropdownPopupProps } from './DropdownPopup';
export interface PopoverProps extends Omit<DropdownPopupProps, 'role' | 'id'> {
    id?: string;
}
export declare const Popover: ({ id, className, width, ...props }: PopoverProps) => import("react").JSX.Element;
export declare const Tooltip: ({ content, children }: {
    content: ReactNode;
    children: ReactNode;
}) => import("react").JSX.Element;
export interface MenuItem {
    id: string;
    label: ReactNode;
    group?: string;
    danger?: boolean;
    disabled?: boolean;
    onSelect: () => void;
}
export declare const DropdownMenu: ({ items, children, label, ...props }: NativeButtonProps & {
    items: readonly MenuItem[];
    label: string;
}) => import("react").JSX.Element;
export declare const Drawer: ({ className, side, ...props }: DialogProps & {
    side?: "right" | "left";
}) => import("react").JSX.Element;
