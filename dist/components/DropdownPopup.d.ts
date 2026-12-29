import { type ReactNode, type RefObject } from 'react';
export interface DropdownPopupProps {
    open: boolean;
    anchor: RefObject<HTMLElement | null>;
    id: string;
    activeId?: string;
    multiple?: boolean;
    label: string;
    role?: 'listbox' | 'group' | 'dialog' | 'tooltip' | 'menu';
    width?: number;
    maxHeight?: number;
    className?: string;
    onDismiss: () => void;
    children: ReactNode;
}
export declare function DropdownPopup({ open, anchor, id, activeId, multiple, label, role, width: popupWidth, maxHeight, className, onDismiss, children, }: DropdownPopupProps): import("react").ReactPortal | null;
