// 允许留空
import { useState } from 'react';
import { InputNumber } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState<number | null>(null);
  return (
    <InputNumber
      aria-label="数量"
      allowEmpty
      placeholder="不限制"
      value={value}
      onChange={setValue}
    />
  );
}
