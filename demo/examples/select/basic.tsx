// 基础选择
import { useState } from 'react';
import { Select } from '@chrislincp/air-ui';
const options = [
  { value: 'atlas', label: '地图编辑器' },
  { value: 'ink', label: '黑白相册' },
  { value: 'home', label: '个人作品站' },
  { value: 'admin', label: '管理后台' },
];
export default function Example() {
  const [value, setValue] = useState('atlas');
  return <Select label="选择项目" value={value} onChange={setValue} options={options} />;
}
