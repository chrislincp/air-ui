// 清空受控数值
import { useState } from 'react';
import { InputNumber, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState<number | null>(5);
  return (
    <Stack>
      <InputNumber
        aria-label="库存上限"
        allowEmpty
        value={value}
        onChange={setValue}
        onClear={() => setValue(null)}
        placeholder="不限"
        min={0}
      />
      <output>当前上限 · {value ?? '不限'}</output>
    </Stack>
  );
}
