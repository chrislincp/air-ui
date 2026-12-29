// 输入与清空
import { useState } from 'react';
import { Input } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState('杭州');
  return (
    <Input
      aria-label="名称"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
      placeholder="输入名称"
    />
  );
}
