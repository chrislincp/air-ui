// 拖动或点击箭头排序
import { useState } from 'react';
import { ReorderList } from '@chrislincp/air-ui';

export default function Example() {
  const [items, setItems] = useState(['概览', '收藏', '下载']);
  return (
    <ReorderList
      size="sm"
      label="栏目"
      items={items}
      itemKey={(name) => name}
      onChange={setItems}
      removable
      renderItem={(name) => name}
    />
  );
}
