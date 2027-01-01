import { type ButtonSize } from './Button';
export interface DateRange {
    start: string;
    end: string;
}
export interface DateRangePickerProps {
    value: DateRange | null;
    onChange: (value: DateRange) => void;
    presets?: readonly {
        label: string;
        value: DateRange;
    }[];
    min?: string;
    max?: string;
    today?: string;
    label?: string;
    disabled?: boolean;
    size?: ButtonSize;
    className?: string;
}
export declare function DateRangePicker({ value, onChange, presets, min, max, today, label, disabled, size, className, }: DateRangePickerProps): import("react").JSX.Element;
