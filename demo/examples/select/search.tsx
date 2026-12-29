// 可搜索与自定义匹配
import { useState } from 'react';
import { Select } from '@chrislincp/air-ui';
const options = [
  { value: 'hz', label: '杭州' },
  { value: 'bj', label: '北京' },
  { value: 'sh', label: '上海' },
];
export default function Example() {
  const [value, setValue] = useState('hz');
  return (
    <Select
      label="搜索城市"
      searchable
      searchPlaceholder="试试 hz 或杭州"
      value={value}
      onChange={setValue}
      options={options}
      filterOption={(option, q) =>
        option.label.includes(q) || option.value.startsWith(q.toLowerCase())
      }
    />
  );
}
