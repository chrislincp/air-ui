// 长内容与固定页脚
import { useState } from 'react';
import { Dialog, Button } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开</Button>
      <Dialog
        title="记录"
        open={open}
        onClose={() => setOpen(false)}
        footer={<Button onClick={() => setOpen(false)}>关闭</Button>}
      >
        {Array.from({ length: 40 }, (_, i) => (
          <p key={i}>第 {i + 1} 条记录</p>
        ))}
      </Dialog>
    </>
  );
}
