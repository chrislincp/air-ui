// 在弹窗中限制可选日期
import { useState } from 'react';
import { Button, Dialog, DateRangePicker, type DateRange } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<DateRange | null>(null);
  return (
    <>
      <Button onClick={() => setOpen(true)}>选择档期</Button>
      <Dialog open={open} title="春季档期" onClose={() => setOpen(false)}>
        <DateRangePicker
          value={value}
          label="活动日期"
          onChange={setValue}
          today="2024-02-29"
          min="2024-02-28"
          max="2024-03-03"
        />
      </Dialog>
    </>
  );
}
