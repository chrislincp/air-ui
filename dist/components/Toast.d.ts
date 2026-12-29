import { type ReactNode } from 'react';
export type ToastTone = 'info' | 'success' | 'warning' | 'danger';
export type ToastPosition = 'top-center' | 'top-right' | 'bottom-right';
export interface ToastInput {
    title: string;
    description?: string;
    tone?: ToastTone;
    durationMs?: number;
    loading?: boolean;
}
interface ToastContextValue {
    push: (input: ToastInput) => number;
    update: (id: number, patch: Partial<ToastInput>) => void;
    dismiss: (id: number) => void;
}
export declare function ToastProvider({ children, position, }: {
    children: ReactNode;
    position?: ToastPosition;
}): import("react").JSX.Element;
export declare function useToast(): ToastContextValue;
export {};
