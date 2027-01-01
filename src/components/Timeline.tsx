import { cn } from '../utils/cn';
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

export const Timeline = ({ items, ariaLabel, className, style }: TimelineProps) => {
  const showLabels = items.some(
    ({ label }) => label != null && typeof label !== 'boolean' && label !== '',
  );
  return (
    <ol
      className={cn('air-timeline', className)}
      style={style}
      aria-label={ariaLabel}
      role="list"
    >
      {items.map(({ id, label, marker, content }) => (
        <li key={id} className="air-timeline__item">
          {showLabels && <div className="air-timeline__label">{label}</div>}
          <div className="air-timeline__rail" aria-hidden="true">
            <span className="air-timeline__marker">{marker ?? <span className="air-timeline__dot" />}</span>
          </div>
          <div className="air-timeline__content">{content}</div>
        </li>
      ))}
    </ol>
  );
};
