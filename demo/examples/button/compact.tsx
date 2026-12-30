// 紧凑模式
import { Icon, Button, IconButton, LinkButton, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space data-air-density="compact" role="group" aria-label="紧凑按钮">
      <IconButton size="xs" label="新增" variant="secondary">
        <Icon name="Plus" size={14} />
      </IconButton>
      <LinkButton size="sm" href="#/guide/start">使用指南</LinkButton>
      <Button>取消</Button>
      <Button size="lg" variant="primary">保存</Button>
    </Space>
  );
}
