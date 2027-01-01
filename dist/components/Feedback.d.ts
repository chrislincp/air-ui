import { type ReactNode } from 'react';
import type { ThemeMode } from '../theme/useTheme';
export type BannerTone = 'info' | 'success' | 'warning' | 'danger';
export interface NoticeBannerProps {
    tone?: BannerTone;
    title?: ReactNode;
    children: ReactNode;
    action?: ReactNode;
    onDismiss?: () => void;
    className?: string;
}
export declare function NoticeBanner({ tone, title, children, action, onDismiss, className, }: NoticeBannerProps): import("react").JSX.Element;
export interface AccordionItem {
    id: string;
    title: ReactNode;
    content: ReactNode;
}
export interface AccordionProps {
    items: readonly AccordionItem[];
    openIds?: readonly string[];
    onOpenChange?: (ids: string[]) => void;
    keepMounted?: boolean;
    defaultOpenIds?: readonly string[];
    multiple?: boolean;
    className?: string;
}
export declare function Accordion({ items, openIds: controlled, onOpenChange, keepMounted, defaultOpenIds, multiple, className, }: AccordionProps): import("react").JSX.Element;
export interface EmptyStateProps {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
    className?: string;
}
export declare function EmptyState({ icon, title, description, action, className }: EmptyStateProps): import("react").JSX.Element;
export interface ThemeToggleProps {
    mode: ThemeMode;
    onChange: (mode: ThemeMode) => void;
    systemLabel?: string;
    size?: 'sm' | 'md';
}
export declare function ThemeToggle({ mode, onChange, systemLabel, size }: ThemeToggleProps): import("react").JSX.Element;
