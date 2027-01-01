// 版本记录
import { Badge, Icon, Timeline } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Timeline
      ariaLabel="版本记录"
      style={{ '--air-timeline-label-width': '5em', '--air-timeline-gap': '16px' }}
      items={[
        {
          id: 'v2',
          label: '1 月 8 日',
          marker: <Icon name="GitBranch" size={16} />,
          content: <span>增加批量导出功能　<Badge tone="success">已发布</Badge></span>,
        },
        { id: 'v1', label: '1 月 6 日', content: '支持选择导出目录' },
      ]}
    />
  );
}
