// YYYY-MM-DD represents a calendar day, independent of the computer's UTC offset.
// UTC is used only as an arithmetic grid, never to interpret a user's local instant.
const pad = (n: number) => String(n).padStart(2, '0');

export function localDay() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const monthOf = (day: string) => Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7)) - 1;
export const dateOf = (month: number, day: number) =>
  `${String(Math.floor(month / 12)).padStart(4, '0')}-${pad((month % 12) + 1)}-${pad(day)}`;
export const daysIn = (month: number) => {
  const date = new Date(dateOf(month, 1));
  date.setUTCMonth(date.getUTCMonth() + 1, 0);
  return date.getUTCDate();
};
export const weekday = (day: string) => (new Date(day).getUTCDay() + 6) % 7;
export const duration = (start: string, end: string) =>
  (Date.parse(end) - Date.parse(start)) / 86400000 + 1;
export const validDay = (day: string) => {
  if (!/^\d{4}-\d\d-\d\d$/.test(day) || day < '0001-01-01') return false;
  const time = Date.parse(day);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === day;
};
export const clamp = (day: string, min: string, max: string) =>
  day < min ? min : day > max ? max : day;

const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

export function stepDay(day: string, key: string, shift: boolean, min: string, max: string) {
  if (key === 'PageUp' || key === 'PageDown') {
    const index = monthOf(day) + (key === 'PageUp' ? -1 : 1) * (shift ? 12 : 1);
    if (index < monthOf(min)) return min;
    if (index > monthOf(max)) return max;
    return clamp(dateOf(index, Math.min(Number(day.slice(8)), daysIn(index))), min, max);
  }
  const delta = key === 'Home' ? -weekday(day) : key === 'End' ? 6 - weekday(day) : steps[key];
  if (delta === undefined) return;
  const next = Date.parse(day) + delta * 86400000;
  if (next <= Date.parse(min)) return min;
  if (next >= Date.parse(max)) return max;
  return new Date(next).toISOString().slice(0, 10);
}
