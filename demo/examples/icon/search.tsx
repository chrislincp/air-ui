// 全部图标，点击复制用法
import { useState } from 'react';
import {
  Button,
  Icon,
  iconList,
  SearchInput,
  Stack,
  useClipboard,
  useToast,
} from '@chrislincp/air-ui';

export default function Example() {
  const [query, setQuery] = useState('');
  const { copy } = useClipboard();
  const { push } = useToast();
  const matches = iconList.filter(({ name, label, category, keywords }) =>
    [name, label, category, keywords].some((s) =>
      s.toLowerCase().includes(query.trim().toLowerCase()),
    ),
  );
  return (
    <Stack style={{ width: '100%' }}>
      <SearchInput
        aria-label="搜索图标"
        placeholder="输入图标名称、中文关键词或分类"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery('')}
      />
      <span role="status">{matches.length ? `共 ${matches.length} 个图标` : '未找到图标'}</span>
      <div style={{ maxHeight: 420, overflow: 'auto' }}>
        {[...new Set(matches.map((item) => item.category))].map((category) => (
          <div key={category}>
            <strong>{category}</strong>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(106px, 1fr))',
                gap: 4,
                marginBlock: 8,
              }}
            >
              {matches
                .filter((item) => item.category === category)
                .map(({ name, label }) => (
                  <Button
                    key={name}
                    title={label}
                    variant="ghost"
                    style={{ height: 'auto', padding: '12px 4px' }}
                    onClick={async () => {
                      const code = `<Icon name="${name}" />`;
                      push({ title: (await copy(code)) ? `已复制 ${name}` : code });
                    }}
                  >
                    <span
                      style={{
                        display: 'grid',
                        justifyItems: 'center',
                        gap: 6,
                        fontSize: 12,
                        whiteSpace: 'normal',
                        overflowWrap: 'anywhere',
                      }}
                    >
                      <Icon name={name} size={21} />
                      {name}
                    </span>
                  </Button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Stack>
  );
}
