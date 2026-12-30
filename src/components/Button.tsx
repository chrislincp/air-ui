import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../utils/cn';
import { Spinner } from './Spinner';

export type ButtonVariant = 'primary' | 'secondary' | 'subtle' | 'ghost' | 'danger' | 'danger-soft' | 'danger-ghost';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export interface NativeButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonStyleProps {
  ref?: React.Ref<HTMLButtonElement>;
}

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonStyleProps {
  ref?: React.Ref<HTMLAnchorElement>;
  disabled?: boolean;
}

type IconMode = { iconOnly?: false } | { iconOnly: true; 'aria-label': string };

type ButtonAction = NativeButtonProps & IconMode & { href?: never };
type ButtonLink = LinkButtonProps & IconMode & { href: string | undefined };
export type ButtonProps = ButtonAction | ButtonLink;

// Keep ref and event types specific to the rendered element in JSX.
export function Button(props: ButtonAction): React.JSX.Element;
export function Button(props: ButtonLink): React.JSX.Element;
export function Button(props: ButtonProps): React.JSX.Element;
export function Button({
  variant = 'secondary',
  size = 'md',
  loading = false,
  iconOnly = false,
  leftIcon,
  rightIcon,
  disabled,
  className,
  children,
  ...props
}: (NativeButtonProps & IconMode) | ButtonLink) {
  const inactive = disabled || loading || ('href' in props && props.href == null);
  const classes = cn(
    'air-btn',
    `air-btn--${variant}`,
    `air-btn--${size}`,
    iconOnly && 'air-btn--icon',
    className,
  );
  const content = (
    <>
      {loading ? <Spinner size={14} label="" /> : leftIcon}
      {!(iconOnly && loading) && children}
      {!loading && rightIcon}
    </>
  );

  if ('href' in props) {
    return (
      <a
        {...props}
        className={classes}
        href={inactive ? undefined : props.href}
        role={inactive ? 'link' : props.role}
        aria-disabled={inactive || props['aria-disabled']}
        aria-busy={loading || props['aria-busy']}
        tabIndex={inactive ? -1 : props.tabIndex}
        onClick={
          inactive
            ? (event) => {
                event.preventDefault();
                event.stopPropagation();
              }
            : props.onClick
        }
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...props}
      type={props.type ?? 'button'}
      disabled={inactive}
      aria-busy={loading || props['aria-busy']}
      className={classes}
    >
      {content}
    </button>
  );
}

export interface IconButtonProps extends NativeButtonProps {
  label: string;
}

export function IconButton({ label, variant = 'ghost', title, ...props }: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      iconOnly
      aria-label={props['aria-label'] ?? label}
      title={title ?? label}
    />
  );
}

export function LinkButton(props: LinkButtonProps) {
  return <Button {...props} href={props.href} />;
}
