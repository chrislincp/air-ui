export declare function localDay(): string;
export declare const monthOf: (day: string) => number;
export declare const dateOf: (month: number, day: number) => string;
export declare const daysIn: (month: number) => number;
export declare const weekday: (day: string) => number;
export declare const duration: (start: string, end: string) => number;
export declare const validDay: (day: string) => boolean;
export declare const clamp: (day: string, min: string, max: string) => string;
export declare function stepDay(day: string, key: string, shift: boolean, min: string, max: string): string | undefined;
