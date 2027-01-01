import type { CSSProperties, Key, ReactNode } from 'react';
export interface TimelineItem {
    id: Key;
    label?: ReactNode;
    /** Decorative only. Include any meaningful status in content as text. */
    marker?: ReactNode;
    content: ReactNode;
}
export interface TimelineProps {
    items: readonly TimelineItem[];
    ariaLabel?: string;
    className?: string;
    style?: CSSProperties & {
        '--air-timeline-label-width'?: string;
        '--air-timeline-gap'?: string;
    };
}
export declare const Timeline: ({ items, ariaLabel, className, style }: TimelineProps) => import("react").JSX.Element;
