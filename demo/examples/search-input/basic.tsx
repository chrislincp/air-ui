// 按 / 聚焦搜索
import { useState } from 'react';
import { SearchInput } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState('');
  return (
    <SearchInput
      aria-label="搜索文件"
      shortcut="/"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onClear={() => setValue('')}
      placeholder="搜索文件"
    />
  );
}
