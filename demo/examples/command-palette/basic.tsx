// 按名称和关键词搜索
import { useState } from 'react';
import { Button, CommandPalette, Space } from '@chrislincp/air-ui';

export default function Example() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('概览');
  return (
    <Space>
      <Button onClick={() => setOpen(true)}>打开</Button>
      {current}
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        placeholder="搜索视图"
        commands={['概览', '收藏', '最近浏览'].map((label) => ({
          id: label,
          label,
          action: () => setCurrent(label),
        }))}
      />
    </Space>
  );
}
