import type { HTMLAttributes, ReactNode } from 'react';
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    variant?: 'default' | 'recessed' | 'interactive';
    title?: ReactNode;
    description?: ReactNode;
    extra?: ReactNode;
    footer?: ReactNode;
    noPadding?: boolean;
}
export declare function Card({ variant, title, description, extra, footer, noPadding, className, children, ...props }: CardProps): import("react").JSX.Element;
export interface StatCardProps {
    label: ReactNode;
    value: ReactNode;
    hint?: ReactNode;
    extra?: ReactNode;
    className?: string;
}
export declare function StatCard({ label, value, hint, extra, className }: StatCardProps): import("react").JSX.Element;
