import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: 'default' | 'recessed' | 'interactive';
  title?: ReactNode;
  description?: ReactNode;
  extra?: ReactNode;
  footer?: ReactNode;
  noPadding?: boolean;
}

export function Card({
  variant = 'default',
  title,
  description,
  extra,
  footer,
  noPadding = false,
  className,
  children,
  ...props
}: CardProps) {
  const hasHeader = title !== undefined || description !== undefined || extra !== undefined;
  return (
    <div
      className={cn(
        'air-card',
        variant === 'recessed' && 'air-card--recessed',
        variant === 'interactive' && 'air-card--interactive',
        className,
      )}
      {...props}
    >
      {hasHeader && (
        <div className="air-card__header">
          <div>
            {title !== undefined && <h3 className="air-card__title">{title}</h3>}
            {description !== undefined && <p className="air-card__desc">{description}</p>}
          </div>
          {extra}
        </div>
      )}
      <div className={noPadding ? undefined : 'air-card__body'}>{children}</div>
      {footer !== undefined && <div className="air-card__footer">{footer}</div>}
    </div>
  );
}

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  hint?: ReactNode;
  extra?: ReactNode;
  className?: string;
}

export function StatCard({ label, value, hint, extra, className }: StatCardProps) {
  return (
    <div className={cn('air-stat', className)}>
      <div className="air-stat__top">
        <span>{label}</span>
        {extra}
      </div>
      <div className="air-stat__value">{value}</div>
      {hint !== undefined && <div className="air-stat__hint">{hint}</div>}
    </div>
  );
}
