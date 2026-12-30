// 隐藏移动按钮，拖动手柄或聚焦后按上下方向键排序
import { useState } from 'react';
import { ReorderList } from '@chrislincp/air-ui';

export default function Example() {
  const [items, setItems] = useState(['首页', '文档', '关于']);
  return (
    <ReorderList
      label="导航顺序"
      items={items}
      itemKey={(name) => name}
      onChange={setItems}
      showMoveButtons={false}
      removable
      renderItem={(name) => name}
    />
  );
}
