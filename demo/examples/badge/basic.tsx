// 状态与圆点
import { Badge, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space>
      <Badge>草稿</Badge>
      <Badge tone="accent">新功能</Badge>
      <Badge tone="gold">推荐</Badge>
      <Badge dot tone="success">
        已完成
      </Badge>
      <Badge tone="warning">待确认</Badge>
      <Badge tone="danger">失败</Badge>
    </Space>
  );
}
