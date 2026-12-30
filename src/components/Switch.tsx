import { Icon } from './Icon';
import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type ReactNode,
} from 'react';
import { cn } from '../utils/cn';

export interface SwitchProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'onChange' | 'size' | 'children'
> {
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
}

export interface CheckboxProps extends SwitchProps {
  size?: 'sm' | 'md';
  indeterminate?: boolean;
}

function CheckControl({
  kind,
  label,
  ref,
  onChange,
  className,
  disabled,
  size,
  indeterminate = false,
  ...props
}: CheckboxProps & { kind: 'checkbox' | 'switch' }) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  useLayoutEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  });
  const isSwitch = kind === 'switch';
  return (
    <label
      className={cn(
        'air-toggle-label',
        size === 'sm' && 'air-toggle-label--sm',
        disabled && 'air-toggle-label--disabled',
        (!isSwitch || label !== undefined) && className,
      )}
    >
      <span
        className={cn(
          isSwitch ? 'air-switch' : 'air-checkbox',
          isSwitch && label === undefined && className,
        )}
      >
        <input
          {...props}
          type="checkbox"
          aria-readonly={props.readOnly || props['aria-readonly']}
          role={isSwitch ? 'switch' : props.role}
          onClick={(event) => {
            if (props.readOnly) event.preventDefault();
            else props.onClick?.(event);
          }}
          ref={input}
          disabled={disabled}
          onChange={(e) => {
            if (!props.readOnly) onChange?.(e.currentTarget.checked);
            if (indeterminate) e.currentTarget.indeterminate = true;
          }}
        />
        {isSwitch ? (
          <span className="air-switch__thumb" />
        ) : indeterminate ? (
          <span aria-hidden="true">−</span>
        ) : (
          <Icon name="Check" size={12} strokeWidth={3} aria-hidden="true" />
        )}
      </span>
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}

export function Switch(props: SwitchProps) {
  return <CheckControl {...props} kind="switch" />;
}

export function Checkbox({ indeterminate = false, ...props }: CheckboxProps) {
  return <CheckControl {...props} indeterminate={indeterminate} kind="checkbox" />;
}
