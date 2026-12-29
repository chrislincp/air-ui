// 键盘选择操作
import { useState } from 'react';
import { DropdownMenu, Space } from '@chrislincp/air-ui';

export default function Example() {
  const [sort, setSort] = useState('按名称');
  return (
    <Space>
      <DropdownMenu
        label="选择排序"
        items={['按名称', '按时间', '按大小'].map((label) => ({
          id: label,
          label,
          onSelect: () => setSort(label),
        }))}
      >
        排序方式
      </DropdownMenu>
      {sort}
    </Space>
  );
}
