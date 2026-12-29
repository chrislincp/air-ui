// 紧凑表格与固定表头
import { useState } from 'react';
import { Table, Stack, Switch } from '@chrislincp/air-ui';

export default function Example() {
  const [loading, setLoading] = useState(false);
  return (
    <Stack>
      <Switch label="刷新表格" checked={loading} onChange={setLoading} />
      <Table compact sticky loading={loading}>
        <thead>
          <tr>
            <th>文件</th>
            <th>大小</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['notes.md', '24 KB'],
            ['cover.png', '536 KB'],
            ['data.json', '34 KB'],
          ].map(([name, size]) => (
            <tr key={name}>
              <td>{name}</td>
              <td>{size}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Stack>
  );
}
