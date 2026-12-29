// 前后缀与只读
import { Input, Stack } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Stack>
      <Input aria-label="路径" leftSlot="https://" rightSlot=".org" defaultValue="example" />
      <Input size="sm" readOnly aria-label="版本" value="v1.0.0" />
    </Stack>
  );
}
