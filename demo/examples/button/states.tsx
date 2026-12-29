// 加载、禁用与危险操作
import { Button, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space>
      <Button loading>提交中</Button>
      <Button disabled>不可用</Button>
      <Button variant="danger-soft">移除</Button>
      <Button variant="danger">删除</Button>
    </Space>
  );
}
