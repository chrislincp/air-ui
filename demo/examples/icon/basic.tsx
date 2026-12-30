// 尺寸、颜色与无障碍名称
import { Icon, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space>
      <Icon name="Download" size={16} />
      <Icon name="Github" size={20} />
      <Icon name="CheckCircle2" label="已保存" color="var(--air-success)" />
    </Space>
  );
}
