// 侧边编辑
import { useState } from 'react';
import { Button, Drawer, Input } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开</Button>
      <Drawer title="筛选" open={open} onClose={() => setOpen(false)}>
        <Input aria-label="筛选" placeholder="关键词" />
      </Drawer>
    </>
  );
}
