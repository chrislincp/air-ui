// 键盘操作
import { useState } from 'react';
import { Card } from '@chrislincp/air-ui';

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Card
      variant="interactive"
      title="项目笔记"
      aria-pressed={pinned}
      onClick={() => setPinned(!pinned)}
    >
      {pinned ? '已置顶，再次操作可取消' : '点击或按 Enter、空格键置顶'}
    </Card>
  );
}
