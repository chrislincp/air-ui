// 带图标的选项
import { useState } from 'react';
import { Icon, Select } from '@chrislincp/air-ui';

const options = [
  { value: 'cloud', label: '云盘', icon: <Icon name="Cloud" size={16} /> },
  { value: 'local', label: '本地', icon: <Icon name="HardDrive" size={16} /> },
];

export default function Example() {
  const [value, setValue] = useState('cloud');
  return <Select label="存储位置" options={options} value={value} onChange={setValue} />;
}
