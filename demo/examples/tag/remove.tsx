// 可移除标签
import { useState } from 'react';
import { Space, Tag } from '@chrislincp/air-ui';

export default function Example() {
  const [tags, setTags] = useState(['杭州', '上海', '北京']);
  return (
    <Space>
      {tags.map((tag) => (
        <Tag key={tag} onRemove={() => setTags(tags.filter((t) => t !== tag))}>
          {tag}
        </Tag>
      ))}
      {!tags.length && '已清空'}
    </Space>
  );
}
