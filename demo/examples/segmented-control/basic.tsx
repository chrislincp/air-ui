// 切换视图
import { useState } from 'react';
import { SegmentedControl } from '@chrislincp/air-ui';
const options = ['列表', '网格', '时间线'].map((value) => ({ value, label: value }));
export default function Example() {
  const [value, setValue] = useState('列表');
  return (
    <SegmentedControl ariaLabel="视图" options={options} value={value} onChange={setValue} />
  );
}
