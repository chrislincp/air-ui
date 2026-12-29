// 链接按钮
import { Button, Space } from '@chrislincp/air-ui';
import { ArrowUpRight } from 'lucide-react';

export default function Example() {
  return (
    <Space>
      <Button href="#/guide/start">快速开始</Button>
      <Button
        href="https://react.dev"
        target="_blank"
        rel="noreferrer"
        rightIcon={<ArrowUpRight size={15} />}
      >
        React 文档
      </Button>
      <Button href="#/guide/start" disabled>
        暂不可用
      </Button>
    </Space>
  );
}
