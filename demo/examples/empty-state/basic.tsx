// 带操作的空状态
import { EmptyState, Button } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <EmptyState
      title="没有匹配结果"
      description="换一个关键词试试"
      action={<Button size="sm">清空筛选</Button>}
    />
  );
}
