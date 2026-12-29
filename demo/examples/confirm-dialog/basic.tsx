// 二次确认
import { useState } from 'react';
import { Button, ConfirmDialog, Space } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [removed, setRemoved] = useState(false);
  return (
    <Space>
      <Button variant="danger-soft" disabled={removed} onClick={() => setOpen(true)}>
        {removed ? '已移除' : '移除草稿'}
      </Button>
      <ConfirmDialog
        open={open}
        title="移除草稿？"
        message="仅影响当前示例。"
        danger
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setRemoved(true);
          setOpen(false);
        }}
      />
    </Space>
  );
}
