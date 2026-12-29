interface SpinnerProps {
  label?: string;
  size?: number;
}

export const Spinner = ({ label = '加载中', size = 16 }: SpinnerProps) => (
  <span
    role={label ? 'status' : undefined}
    aria-label={label || undefined}
    aria-hidden={!label || undefined}
    className="air-spinner"
    style={{ width: size, height: size }}
  />
);
