// 跨年范围与快捷选择
import { useState } from 'react';
import { DateRangePicker, type DateRange } from '@chrislincp/air-ui';

export default function Example() {
  const recent = { start: '2026-12-26', end: '2027-01-01' };
  const [value, setValue] = useState<DateRange>(recent);
  return (
    <DateRangePicker
      label="统计日期"
      value={value}
      onChange={setValue}
      today="2027-01-01"
      max="2027-01-01"
      min="2024-01-01"
      presets={[
        { label: '最近 7 天', value: recent },
        { label: '最近 30 天', value: { start: '2026-12-03', end: '2027-01-01' } },
        { label: '上月', value: { start: '2026-12-01', end: '2026-12-31' } },
      ]}
    />
  );
}
