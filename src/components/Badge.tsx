import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

export type BadgeTone = 'neutral' | 'accent' | 'gold' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: 'sm' | 'md';
  dot?: boolean;
  children: ReactNode;
}

export function Badge({
  tone = 'neutral',
  size = 'sm',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'air-badge',
        `air-badge--${tone}`,
        size === 'md' && 'air-badge--md',
        className,
      )}
      {...props}
    >
      {dot && <span className="air-badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
