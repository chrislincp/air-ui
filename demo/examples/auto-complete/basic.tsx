// 允许自由输入
import { useState } from 'react';
import { AutoComplete } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState('');
  return (
    <AutoComplete
      aria-label="城市"
      value={value}
      onChange={setValue}
      options={options}
      placeholder="输入或选择城市"
    />
  );
}
