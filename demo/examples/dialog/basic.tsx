// 基础对话框
import { useState } from 'react';
import { Dialog, Button } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>打开</Button>
      <Dialog
        title="预览"
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            完成
          </Button>
        }
      >
        按 Esc 或点击遮罩关闭。
      </Dialog>
    </>
  );
}
