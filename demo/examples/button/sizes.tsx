// 尺寸与图标
import { Button, Space } from '@chrislincp/air-ui';
import { Plus } from 'lucide-react';
export default function Example() {
  return (
    <Space>
      <Button size="sm">小号</Button>
      <Button leftIcon={<Plus size={16} />}>添加</Button>
      <Button size="lg">大号</Button>
    </Space>
  );
}
