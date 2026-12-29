// 限制长度
import { useState } from 'react';
import { Textarea, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState('');
  return (
    <Stack>
      <Textarea
        aria-label="备注"
        maxLength={120}
        rows={3}
        placeholder="添加备注"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <small>{value.length} / 120</small>
    </Stack>
  );
}
