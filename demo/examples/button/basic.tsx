// 按钮样式
import { Button, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space>
      <Button variant="primary">新建项目</Button>
      <Button>取消</Button>
      <Button variant="subtle">稍后</Button>
      <Button variant="ghost">详情</Button>
    </Space>
  );
}
