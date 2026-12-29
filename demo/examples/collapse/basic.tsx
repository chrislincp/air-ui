// 可折叠区域
import { Collapse, Input } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Collapse title="高级设置">
      <Input aria-label="备注" placeholder="关闭后保留输入内容" />
    </Collapse>
  );
}
