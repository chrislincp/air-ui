import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../utils/cn';

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Switch({ checked, onChange, label, disabled = false, className }: SwitchProps) {
  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={cn('air-switch', checked && 'air-switch--checked', !label && className)}
    >
      <span className="air-switch__thumb" />
    </button>
  );

  if (!label) return control;
  return (
    <label className={cn('air-toggle-label', disabled && 'air-toggle-label--disabled', className)}>
      {control}
      <span>{label}</span>
    </label>
  );
}

export interface CheckboxProps {
  indeterminate?: boolean;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  indeterminate = false,
  checked,
  onChange,
  label,
  disabled = false,
  className,
}: CheckboxProps) {
  return (
    <label className={cn('air-toggle-label', disabled && 'air-toggle-label--disabled', className)}>
      <span className={cn('air-checkbox', (checked || indeterminate) && 'air-checkbox--checked')}>
        <input
          type="checkbox"
          ref={(node) => {
            if (node) node.indeterminate = indeterminate;
          }}
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange(e.target.checked)}
        />
        {indeterminate ? '−' : checked && <Check size={12} strokeWidth={3} />}
      </span>
      {label !== undefined && <span>{label}</span>}
    </label>
  );
}
