// 尺寸与图标
import { Icon, Button, Space } from '@chrislincp/air-ui';
export default function Example() {
  return (
    <Space>
      <Button size="sm">小号</Button>
      <Button leftIcon={<Icon name="Plus" size={16} />}>添加</Button>
      <Button size="lg">大号</Button>
    </Space>
  );
}
