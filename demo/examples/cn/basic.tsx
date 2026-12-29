// 合并条件类名
import { cn } from '@chrislincp/air-ui';

export default function Example() {
  return <code>{cn('item', false && 'disabled', 'active')}</code>;
}
