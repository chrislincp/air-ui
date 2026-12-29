import { type ReactNode } from 'react';
export interface CommandItem {
    id: string;
    label: string;
    group?: string;
    disabled?: boolean;
    hint?: string;
    keywords?: readonly string[];
    icon?: ReactNode;
    action: () => void;
}
export interface CommandPaletteProps {
    open: boolean;
    commands?: readonly CommandItem[];
    getResults?: (query: string, commands: readonly CommandItem[]) => readonly CommandItem[];
    placeholder?: string;
    searchLabel?: string;
    className?: string;
    emptyText?: string;
    footer?: ReactNode;
    onClose: () => void;
}
export declare function CommandPalette({ open, commands, getResults, placeholder, className, searchLabel, emptyText, footer, onClose, }: CommandPaletteProps): import("react").JSX.Element;
