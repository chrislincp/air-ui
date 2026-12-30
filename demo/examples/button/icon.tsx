// 纯图标按钮
import { useState } from 'react';
import { Icon, Button } from '@chrislincp/air-ui';
export default function Example() {
  const [checked, setChecked] = useState(true);
  return (
    <Button
      iconOnly
      variant="ghost"
      aria-label={checked ? '取消收藏' : '收藏'}
      aria-pressed={checked}
      onClick={() => setChecked(!checked)}
    >
      <Icon name="Star" size={18} fill={checked ? 'currentColor' : 'none'} />
    </Button>
  );
}
