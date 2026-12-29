// 复制结果反馈
import { useClipboard, Button } from '@chrislincp/air-ui';

export default function Example() {
  const { copy, copied } = useClipboard();
  return <Button onClick={() => void copy('Air UI')}>{copied ? '已复制' : '复制名称'}</Button>;
}
