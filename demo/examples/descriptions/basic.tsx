// 两列信息
import { Descriptions } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Descriptions
      columns={2}
      items={[
        { label: '地区', value: '杭州' },
        { label: '语言', value: '简体中文' },
        { label: '版本', value: '1.0.0' },
        { label: '状态', value: '在线' },
      ]}
    />
  );
}
