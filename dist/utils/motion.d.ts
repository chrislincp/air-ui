import { type RefObject } from 'react';
export declare function usePresence<T>(open: boolean, ref: RefObject<HTMLElement | null>, children: T): {
    present: boolean;
    leaving: boolean;
    content: T;
};
export declare function motionTime(element: Element, speed?: string): number;
export declare function useIndicator(selector: string, underline?: boolean): RefObject<HTMLSpanElement | null>;
export declare function useListMotion<T extends HTMLElement>(bottom?: boolean): RefObject<T | null>;
export declare function exitItem(node: HTMLElement | null): (() => void) | undefined;
