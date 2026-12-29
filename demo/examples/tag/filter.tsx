// 可选标签
import { useState } from 'react';
import { Space, Tag } from '@chrislincp/air-ui';

export default function Example() {
  const [filter, setFilter] = useState('全部');
  return (
    <Space>
      {['全部', '进行中', '已完成', '已归档'].map((item) => (
        <Tag
          key={item}
          disabled={item === '已归档'}
          selected={filter === item}
          onSelect={() => setFilter(item)}
        >
          {item}
        </Tag>
      ))}
    </Space>
  );
}
