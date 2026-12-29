import type { AnchorHTMLAttributes, ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from './Button';
import { cn } from '../utils/cn';

export const LinkButton = ({
  variant = 'secondary',
  size = 'md',
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: ButtonVariant; size?: ButtonSize }) => (
  <a {...props} className={cn('air-btn', 'air-btn--' + size, 'air-btn--' + variant, className)} />
);

type BoxProps = HTMLAttributes<HTMLDivElement>;
export const ButtonGroup = ({ className, ...props }: BoxProps) => (
  <div role="group" {...props} className={cn('air-button-group', className)} />
);
export interface ToggleGroupProps<T extends string | number> {
  label: string;
  options: readonly { value: T; label: ReactNode; disabled?: boolean }[];
  values: readonly T[];
  multiple?: boolean;
  onChange: (values: T[]) => void;
}
export function ToggleGroup<T extends string | number>({
  label,
  options,
  values,
  multiple,
  onChange,
}: ToggleGroupProps<T>) {
  return (
    <ButtonGroup aria-label={label}>
      {options.map((o) => {
        const selected = values.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            disabled={o.disabled}
            aria-pressed={selected}
            className="air-btn air-btn--sm air-btn--secondary"
            onClick={() =>
              onChange(
                !multiple
                  ? [o.value]
                  : selected
                    ? values.filter((x) => x !== o.value)
                    : [...values, o.value],
              )
            }
          >
            {o.label}
          </button>
        );
      })}
    </ButtonGroup>
  );
}
type RegionProps = HTMLAttributes<HTMLElement>;
export const AppShell = ({ className, ...props }: BoxProps) => (
  <div {...props} className={cn('air-shell', className)} />
);
export const Sidebar = ({ className, ...props }: RegionProps) => (
  <aside {...props} className={cn('air-sidebar', className)} />
);
export const SidebarHeader = ({ className, ...props }: RegionProps) => (
  <header {...props} className={cn('air-sidebar-header', className)} />
);
export const SidebarFooter = ({ className, ...props }: RegionProps) => (
  <footer {...props} className={cn('air-sidebar-footer', className)} />
);
export const NavGroup = ({
  className,
  label,
  children,
  ...props
}: RegionProps & { label: string }) => (
  <nav {...props} className={cn('air-nav', className)} aria-label={label}>
    <small>{label}</small>
    {children}
  </nav>
);
export const NavItem = ({
  active,
  icon,
  badge,
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
  icon?: ReactNode;
  badge?: ReactNode;
}) => (
  <button
    type="button"
    {...props}
    className={cn('air-nav-item', className)}
    aria-current={active ? 'page' : undefined}
  >
    {icon}
    {children}
    {badge != null && <span>{badge}</span>}
  </button>
);
export const Main = ({ className, ...props }: RegionProps) => (
  <main {...props} className={cn('air-main', className)} />
);
export const PageHeader = ({ className, ...props }: RegionProps) => (
  <header {...props} className={cn('air-page-header', className)} />
);
export const PageContent = ({ className, ...props }: BoxProps) => (
  <div {...props} className={cn('air-page-content', className)} />
);
export const Space = ({ className, ...props }: BoxProps) => (
  <div {...props} className={cn('air-space', className)} />
);
export const Stack = ({ className, ...props }: BoxProps) => (
  <div {...props} className={cn('air-stack', className)} />
);
export const Toolbar = ({ className, ...props }: BoxProps) => (
  <div role="group" {...props} className={cn('air-toolbar', className)} />
);
export const Section = ({
  className,
  heading,
  actions,
  children,
  ...props
}: RegionProps & { heading?: ReactNode; actions?: ReactNode }) => (
  <section {...props} className={cn('air-section', className)}>
    {(heading || actions) && (
      <PageHeader>
        <strong>{heading}</strong>
        {actions}
      </PageHeader>
    )}
    {children}
  </section>
);
export const Divider = ({ children }: { children?: ReactNode }) => (
  <div role="separator" className="air-divider">
    {children}
  </div>
);
