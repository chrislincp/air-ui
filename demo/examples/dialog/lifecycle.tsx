// 关闭时保留或重置内容
import { useState } from 'react';
import { Button, Dialog, Input, Space, Switch } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [keep, setKeep] = useState(false);
  return (
    <Space>
      <Button onClick={() => setOpen(true)}>编辑草稿</Button>
      <Switch label="关闭后保留草稿" checked={keep} onChange={setKeep} />
      <Dialog
        title="编辑草稿"
        open={open}
        initialFocus="input"
        keepMounted={keep}
        onClose={() => setOpen(false)}
        footer={<Button onClick={() => setOpen(false)}>完成</Button>}
      >
        <Input aria-label="草稿标题" placeholder="输入内容后关闭再打开" />
      </Dialog>
    </Space>
  );
}
