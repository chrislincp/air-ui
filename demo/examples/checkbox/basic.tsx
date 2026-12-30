// 勾选与半选
import { useState } from 'react';
import { Checkbox, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  return (
    <Stack>
      <Checkbox size="sm"
        label="全选"
        indeterminate={a !== b}
        checked={a && b}
        onChange={(v) => {
          setA(v);
          setB(v);
        }}
      />
      <Checkbox size="sm" label="图片" checked={a} onChange={setA} />
      <Checkbox size="sm" label="文字" checked={b} onChange={setB} />
    </Stack>
  );
}
