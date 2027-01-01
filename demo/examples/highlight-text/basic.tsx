// 查找关键词
import { useState } from 'react';
import { HighlightText, SearchInput, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [query, setQuery] = useState('导出');
  return (
    <Stack>
      <SearchInput aria-label="查找关键词" placeholder="多个关键词用空格分隔" value={query} onChange={(e) => setQuery(e.target.value)} />
      <p>
        <HighlightText text="导出记录保存在 Export/01.txt。导出 C++ 示例时保留 <tag>。" query={query.split(/\s+/)} />
      </p>
    </Stack>
  );
}
