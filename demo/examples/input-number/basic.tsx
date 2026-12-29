// 范围、步长与精度
import { useState } from 'react';
import { InputNumber } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState<number | null>(1);
  return (
    <InputNumber
      aria-label="缩放比例"
      min={0}
      max={2}
      precision={2}
      step={0.05}
      value={value}
      onChange={setValue}
    />
  );
}
