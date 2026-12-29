// 悬停或聚焦
import { Tooltip, Button } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Tooltip content="将文章保存在本地">
      <Button>保存草稿</Button>
    </Tooltip>
  );
}
