// 内容面板、禁用和关闭
import { useState } from 'react';
import { Tabs } from '@chrislincp/air-ui';

const initial = [
  { value: 'overview', label: '概览', content: '项目概览' },
  { value: 'archive', label: '归档', disabled: true, content: '历史版本' },
  { value: 'notes', label: '笔记', closable: true, content: '工作笔记' },
  { value: 'draft', label: '草稿', closable: true, content: '未发布的草稿' },
];

export default function Example() {
  const [items, setItems] = useState(initial);
  const [value, setValue] = useState('overview');
  return (
    <Tabs
      ariaLabel="工作区"
      items={items}
      value={value}
      onChange={setValue}
      onClose={(id) => setItems((current) => current.filter((item) => item.value !== id))}
    />
  );
}
