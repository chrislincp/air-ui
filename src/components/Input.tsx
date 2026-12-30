import { Icon } from './Icon';
import { useImperativeHandle, useRef, useState } from 'react';
import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react';
import { cn } from '../utils/cn';

export interface FieldProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

export function Field({ label, hint, error, required, htmlFor, className, children }: FieldProps) {
  return (
    <div className={cn('air-field', className)}>
      {label !== undefined && (
        <label className="air-field__label" htmlFor={htmlFor}>
          {label}
          {required && <span className="air-field__req">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <span className="air-field__error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="air-field__hint">{hint}</span>
      )}
    </div>
  );
}

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  ref?: React.Ref<HTMLInputElement>;
  size?: 'sm' | 'md';
  invalid?: boolean;
  onClear?: () => void;
  showPasswordToggle?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
  containerClassName?: string;
}

export function Input({
  ref,
  size = 'md',
  invalid = false,
  onClear,
  showPasswordToggle,
  type,
  leftSlot,
  rightSlot,
  disabled,
  className,
  containerClassName,
  ...props
}: InputProps) {
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current!, []);
  const [visible, setVisible] = useState(false);
  const toggle = type === 'password' && showPasswordToggle;
  const clear =
    onClear && !disabled && !props.readOnly && props.value != null && props.value !== '';
  return (
    <div
      className={cn(
        'air-input-wrap',
        invalid && 'air-input-wrap--invalid',
        disabled && 'air-input-wrap--disabled',
        containerClassName,
      )}
    >
      {leftSlot && <span className="air-input__addon">{leftSlot}</span>}
      <input
        ref={input}
        type={toggle && visible ? 'text' : type}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        className={cn(
          'air-input',
          size === 'sm' && 'air-input--sm',
          clear && 'air-input--clearable',
          className,
        )}
        {...props}
      />
      {clear && (
        <button
          className="air-inline-action"
          type="button"
          aria-label="清空"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            input.current?.focus();
            onClear();
          }}
        >
          <Icon name="X" size={14} />
        </button>
      )}
      {toggle && (
        <button
          className="air-inline-action"
          type="button"
          disabled={disabled}
          aria-label={visible ? '隐藏密码' : '显示密码'}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <Icon name="EyeOff" size={15} /> : <Icon name="Eye" size={15} />}
        </button>
      )}
      {rightSlot && <span className="air-input__addon air-input__addon--right">{rightSlot}</span>}
    </div>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export function Textarea({ invalid = false, className, ...props }: TextareaProps) {
  return (
    <textarea
      aria-invalid={invalid || undefined}
      className={cn('air-textarea', invalid && 'air-textarea--invalid', className)}
      {...props}
    />
  );
}
