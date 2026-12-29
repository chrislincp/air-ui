// 密码可见性
import { Input } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Input
      aria-label="演示密码"
      autoComplete="off"
      type="password"
      showPasswordToggle
      placeholder="输入示例字符"
    />
  );
}
