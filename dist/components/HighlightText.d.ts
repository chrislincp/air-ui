export interface HighlightTextProps {
    text: string;
    /** A single literal phrase, or multiple terms. Longest match wins at the same position. */
    query: string | readonly string[];
    className?: string;
}
export declare const HighlightText: ({ text, query, className }: HighlightTextProps) => string | import("react").JSX.Element;
