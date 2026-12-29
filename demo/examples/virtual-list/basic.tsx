// 一万条记录与动态行高
import { useState } from 'react';
import { VirtualList, Button, Stack } from '@chrislincp/air-ui';
const rows = Array.from({ length: 10000 }, (_, i) => i + 1);
export default function Example() {
  const [index, setIndex] = useState(0);
  return (
    <Stack>
      <Button onClick={() => setIndex(index === 499 ? 0 : 499)}>
        {index === 499 ? '返回开头' : '跳到第 500 条'}
      </Button>
      <VirtualList
        label="记录"
        items={rows}
        itemKey={(n) => n}
        scrollToIndex={index}
        height={200}
        renderItem={(n) => <div style={{ padding: n % 2 ? 10 : 15 }}>记录 {n}</div>}
      />
    </Stack>
  );
}
