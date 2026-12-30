// 切换内容
import { useState } from 'react';
import { Tabs, Stack } from '@chrislincp/air-ui';
const options = ['列表', '网格', '时间线'].map((value) => ({ value, label: value }));
export default function Example() {
  const [value, setValue] = useState('列表');
  return (
    <Stack>
      <Tabs variant="segmented" size="sm" ariaLabel="展示方式" items={options} value={value} onChange={setValue} />
      <div>当前视图 · {value}</div>
    </Stack>
  );
}
