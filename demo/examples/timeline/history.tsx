// 不显示时间标签
import { useState } from 'react';
import { Button, Timeline } from '@chrislincp/air-ui';

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Timeline
      ariaLabel="反馈进度"
      items={[
        { id: 'received', label: expanded && '已提交', content: '已收到反馈' },
        {
          id: 'answered',
          label: expanded ? '已回复' : '',
          content: (
            <>
              <Button size="sm" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                {expanded ? '收起回复' : '查看回复'}
              </Button>
              {expanded && <p>新版本已修复。请重新打开页面。</p>}
            </>
          ),
        },
      ]}
    />
  );
}
