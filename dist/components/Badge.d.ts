import type { HTMLAttributes, ReactNode } from 'react';
export type BadgeTone = 'neutral' | 'accent' | 'gold' | 'success' | 'warning' | 'danger';
export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    tone?: BadgeTone;
    size?: 'sm' | 'md';
    dot?: boolean;
    children: ReactNode;
}
export declare function Badge({ tone, size, dot, className, children, ...props }: BadgeProps): import("react").JSX.Element;
