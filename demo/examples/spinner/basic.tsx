// 加载中
import { Spinner, Space } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Space role="status">
      <Spinner label="" />
      正在加载内容
    </Space>
  );
}
