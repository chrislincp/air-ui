// 搜索与操作
import { Toolbar, Button, SearchInput } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Toolbar aria-label="文件">
      <SearchInput aria-label="文件名称" placeholder="文件名称" />
      <Button>导入</Button>
    </Toolbar>
  );
}
