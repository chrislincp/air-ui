// 只接受选项
import { useState } from 'react';
import { AutoComplete } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState('杭州');
  return (
    <AutoComplete
      aria-label="限定城市"
      selectionOnly
      value={value}
      onChange={setValue}
      options={options}
    />
  );
}
