// 选中与移除
import { useState } from 'react';
import { Space, Tag } from '@chrislincp/air-ui';

export default function Example() {
  const [tags, setTags] = useState(['文档', '设计', '开发']);
  const [selected, setSelected] = useState('设计');
  return (
    <Space>
      {tags.map((tag) => (
        <Tag
          key={tag}
          selected={tag === selected}
          onSelect={() => setSelected(tag)}
          onRemove={() => setTags(tags.filter((t) => t !== tag))}
        >
          {tag}
        </Tag>
      ))}
      {!tags.length && '已清空'}
    </Space>
  );
}
