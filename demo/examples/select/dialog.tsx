// 在对话框中选择
import { useState } from 'react';
import { Button, Dialog, Select } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState('杭州');
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>选择城市 · {value}</Button>
      <Dialog title="城市设置" open={open} onClose={() => setOpen(false)}>
        <Select
          label="对话框城市"
          searchable
          value={value}
          onChange={setValue}
          options={options}
        />
      </Dialog>
    </>
  );
}
