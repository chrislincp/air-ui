import { type ReactNode } from 'react';
export interface DialogProps {
    open: boolean;
    onClose: () => void;
    title?: ReactNode;
    description?: ReactNode;
    footer?: ReactNode;
    size?: 'sm' | 'md' | 'lg';
    header?: ReactNode;
    width?: string | number;
    dismissible?: boolean;
    ariaLabel?: string;
    initialFocus?: string;
    hideCloseButton?: boolean;
    closeOnBackdrop?: boolean;
    keepMounted?: boolean;
    className?: string;
    children: ReactNode;
}
export declare function Dialog({ open, onClose, title, description, footer, size, header, width, ariaLabel, initialFocus, dismissible, hideCloseButton, closeOnBackdrop, keepMounted, className, children, }: DialogProps): import("react").JSX.Element;
export interface ConfirmDialogProps {
    open: boolean;
    title: ReactNode;
    message: ReactNode;
    details?: readonly string[];
    confirmLabel?: string;
    cancelLabel?: string;
    danger?: boolean;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}
export declare function ConfirmDialog({ open, title, message, details, confirmLabel, cancelLabel, danger, loading, onConfirm, onCancel, }: ConfirmDialogProps): import("react").JSX.Element;
export type ConfirmOptions = Omit<ConfirmDialogProps, 'open' | 'onCancel' | 'onConfirm' | 'loading'>;
type Ask = (options: ConfirmOptions) => Promise<boolean>;
export declare const ConfirmProvider: ({ children }: {
    children: ReactNode;
}) => import("react").JSX.Element;
export declare const useConfirm: () => Ask;
export {};
