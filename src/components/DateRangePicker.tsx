import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Button, IconButton, type ButtonSize } from './Button';
import { Icon } from './Icon';
import { Popover } from './Overlays';
import { cn } from '../utils/cn';
import {
  clamp,
  dateOf,
  daysIn,
  duration,
  localDay,
  monthOf,
  stepDay,
  validDay,
  weekday,
} from '../utils/calendar';

export interface DateRange {
  start: string;
  end: string;
}

export interface DateRangePickerProps {
  value: DateRange | null;
  onChange: (value: DateRange) => void;
  presets?: readonly { label: string; value: DateRange }[];
  min?: string;
  max?: string;
  today?: string;
  label?: string;
  disabled?: boolean;
  size?: ButtonSize;
  className?: string;
}

const week = ['一', '二', '三', '四', '五', '六', '日'];
const ordered = (a: string, b: string) => (a <= b ? { start: a, end: b } : { start: b, end: a });
const describe = ({ start, end }: DateRange) => (start === end ? start : start + ' 至 ' + end);
const caption = (month: number) => Math.floor(month / 12) + ' 年 ' + ((month % 12) + 1) + ' 月';

export function DateRangePicker({
  value,
  onChange,
  presets = [],
  min = '0001-01-01',
  max = '9999-12-31',
  today = localDay(),
  label = '日期范围',
  disabled,
  size,
  className,
}: DateRangePickerProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const calendar = useRef<HTMLDivElement>(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [draft, setDraft] = useState<DateRange | null>(null);
  const [first, setFirst] = useState('');
  const [hover, setHover] = useState('');
  const [cursor, setCursor] = useState(today);
  const [month, setMonth] = useState(monthOf(today));
  const focusDay = useRef(false);
  const unavailable = disabled || !validDay(min) || !validDay(max) || min > max;
  const allowed = (range: DateRange | null): range is DateRange =>
    !!range &&
    validDay(range.start) &&
    validDay(range.end) &&
    range.start >= min &&
    range.end <= max &&
    range.start <= range.end;

  const low = monthOf(min);
  const high = monthOf(max);
  const columns = compact || low === high ? 1 : 2;
  const left = Math.max(low, Math.min(month, high - columns + 1));
  const right = left + columns - 1;
  const preview = first ? ordered(first, hover || first) : draft;
  const active = clamp(cursor, min, max);
  const canApply = !first && allowed(draft);

  function reset(range: DateRange | null, narrow: boolean) {
    const next = allowed(range) ? range : null;
    const end = next?.end ?? clamp(today, min, max);
    setDraft(next);
    setFirst('');
    setHover('');
    setCursor(end);
    setMonth(monthOf(end) - (narrow ? 0 : 1));
  }

  function toggle() {
    if (!open) {
      const narrow = window.matchMedia('(max-width: 607px)').matches;
      setCompact(narrow);
      reset(value, narrow);
      focusDay.current = true;
    }
    setOpen(!open);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    if (unavailable) {
      setOpen(false);
      return;
    }
    const query = window.matchMedia('(max-width: 607px)');
    const resize = () => setCompact(query.matches);
    query.addEventListener('change', resize);
    return () => query.removeEventListener('change', resize);
  }, [open, unavailable]);

  useLayoutEffect(() => {
    if (!open) return;
    if (monthOf(active) < left || monthOf(active) > right) {
      setMonth(monthOf(active) - columns + 1);
      return;
    }
    if (focusDay.current) {
      calendar.current
        ?.querySelector<HTMLButtonElement>('[tabindex="0"]')
        ?.focus({ preventScroll: true });
      focusDay.current = false;
    }
  }, [open, active, left, right, columns]);

  function choose(day: string) {
    setHover('');
    setCursor(day);
    if (first && first >= min && first <= max) {
      setDraft(ordered(first, day));
      setFirst('');
    } else {
      setFirst(day);
      setDraft(null);
    }
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, day: string) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const next = stepDay(day, event.key, event.shiftKey, min, max);
    if (!next) return;
    event.preventDefault();
    if (next === day) return;
    focusDay.current = true;
    setCursor(next);
    if (first) setHover(next);
    if (monthOf(next) < left) setMonth(monthOf(next));
    if (monthOf(next) > right) setMonth(monthOf(next) - columns + 1);
  }

  function changeMonth(delta: number) {
    const start = Math.max(low, Math.min(left + delta, high - columns + 1));
    const target = Math.max(start, Math.min(monthOf(active) + delta, start + columns - 1));
    setMonth(start);
    setHover('');
    setCursor(clamp(dateOf(target, Math.min(Number(active.slice(8)), daysIn(target))), min, max));
  }

  function monthPanel(index: number) {
    const firstWeekday = weekday(dateOf(index, 1));
    const last = daysIn(index);
    return (
      <div key={index} className="air-range__month" role="group" aria-label={caption(index)}>
        <div className="air-range__heading">{caption(index)}</div>
        <div className="air-range__week" aria-hidden="true">
          {week.map((text) => (
            <span key={text}>{text}</span>
          ))}
        </div>
        <div className="air-range__grid">
          {Array.from({ length: last }, (_, i) => {
            const day = dateOf(index, i + 1);
            const start = preview?.start === day;
            const end = preview?.end === day;
            const between = preview && day >= preview.start && day <= preview.end;
            return (
              <button
                key={day}
                type="button"
                tabIndex={day === active ? 0 : -1}
                aria-label={day}
                aria-current={day === today ? 'date' : undefined}
                aria-pressed={(!!draft && day >= draft.start && day <= draft.end) || day === first}
                className={cn(
                  'air-range__day',
                  between && 'is-in-range',
                  start && 'is-start',
                  end && 'is-end',
                )}
                style={i === 0 ? { gridColumnStart: firstWeekday + 1 } : undefined}
                disabled={day < min || day > max}
                onPointerEnter={(e) => {
                  if (first && e.pointerType !== 'touch' && !e.currentTarget.disabled)
                    setHover(day);
                }}
                onKeyDown={(e) => onKey(e, day)}
                onClick={() => choose(day)}
              >
                <span>{i + 1}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <>
      <Button
        ref={trigger}
        className={cn('air-range-trigger', className)}
        size={size}
        disabled={unavailable}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={value ? label + '，' + describe(value) : label}
        leftIcon={<Icon name="Calendar" size={15} />}
        onClick={toggle}
      >
        {value ? describe(value) : label}
      </Button>
      <Popover
        id={id}
        anchor={trigger}
        className="air-range"
        label={label}
        open={open}
        width={columns === 1 ? 316 : 578}
        maxHeight={520}
        onDismiss={() => setOpen(false)}
      >
        {presets.length > 0 && (
          <div className="air-range__presets">
            {presets.map((item) => (
              <Button
                key={item.label}
                size="sm"
                variant="ghost"
                aria-pressed={draft?.start === item.value.start && draft.end === item.value.end}
                disabled={!allowed(item.value)}
                onClick={() => reset(item.value, compact)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        )}
        <div className="air-range__calendars" ref={calendar} onPointerLeave={() => setHover('')}>
          <div className="air-range__previous">
            <IconButton
              size="xs"
              label="上一年"
              disabled={left === low}
              onClick={() => changeMonth(-12)}
            >
              <ChevronsLeft size={15} />
            </IconButton>
            <IconButton
              size="xs"
              label="上个月"
              disabled={left === low}
              onClick={() => changeMonth(-1)}
            >
              <ChevronLeft size={15} />
            </IconButton>
          </div>
          {monthPanel(left)}
          {columns === 2 && monthPanel(right)}
          <div className="air-range__next">
            <IconButton
              size="xs"
              label="下个月"
              disabled={right === high}
              onClick={() => changeMonth(1)}
            >
              <ChevronRight size={15} />
            </IconButton>
            <IconButton
              size="xs"
              label="下一年"
              disabled={right === high}
              onClick={() => changeMonth(12)}
            >
              <ChevronsRight size={15} />
            </IconButton>
          </div>
        </div>
        <div className="air-range__footer">
          <div className="air-range__summary" role="status">
            {first ? (
              first + '　请选择结束日期'
            ) : draft ? (
              <>
                {describe(draft)} <strong>共 {duration(draft.start, draft.end)} 天</strong>
              </>
            ) : (
              '请选择开始日期'
            )}
          </div>
          <Button size="sm" variant="ghost" onClick={close}>
            取消
          </Button>
          <Button
            size="sm"
            variant="primary"
            disabled={!canApply}
            onClick={() => {
              if (!canApply) return;
              onChange(draft);
              close();
            }}
          >
            应用
          </Button>
        </div>
      </Popover>
    </>
  );
}
