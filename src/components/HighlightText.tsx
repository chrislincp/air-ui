import { cn } from '../utils/cn';

export interface HighlightTextProps {
  text: string;
  /** A single literal phrase, or multiple terms. Longest match wins at the same position. */
  query: string | readonly string[];
  className?: string;
}

// Literal, case-insensitive matches. React escapes the original text on both sides.
export const HighlightText = ({ text, query, className }: HighlightTextProps) => {
  const terms = typeof query === 'string' ? [query] : query;
  const words = [...new Set(terms)].filter((word) => word.trim() && word.length <= text.length);
  if (!words.length) return text;
  const literal = words
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&'))
    .join('|');
  const parts = text.split(new RegExp('(' + literal + ')', 'iu'));
  const style = cn('air-highlight-text', className);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 ? <mark className={style} key={index}>{part}</mark> : part,
      )}
    </>
  );
};
