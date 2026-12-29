// 紧凑表格与固定表头
import { Table } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Table compact sticky>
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
  );
}
