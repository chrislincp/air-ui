// 列排序、行选择与数据状态
import { useState, type Key } from 'react';
import { Table, Switch, Space, Stack, type TableSort } from '@chrislincp/air-ui';

const rows = [
  { name: 'notes.md', size: 24 },
  { name: 'cover.png', size: 536 },
  { name: 'data.json', size: 34 },
];

export default function Example() {
  const [keys, setKeys] = useState<Key[]>([]);
  const [sort, setSort] = useState<TableSort | null>(null);
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);
  return (
    <Stack>
      <Space>
        <Switch label="加载文件" checked={loading} onChange={setLoading} />
        <Switch label="空列表" checked={empty} onChange={setEmpty} />
        <output>已选 {empty ? 0 : keys.length} 项</output>
      </Space>
      <Table
        aria-label="文件列表"
        rows={empty ? [] : rows}
        rowKey={(row) => row.name}
        loading={loading}
        emptyText="没有文件"
        selectedKeys={keys}
        onSelectionChange={setKeys}
        sort={sort}
        onSortChange={setSort}
        columns={[
          {
            key: 'name',
            title: '文件名',
            render: (row) => row.name,
            compare: (a, b) => a.name.localeCompare(b.name),
          },
          {
            key: 'size',
            title: '大小',
            render: (row) => row.size + ' KB',
            compare: (a, b) => a.size - b.size,
          },
        ]}
      />
    </Stack>
  );
}
