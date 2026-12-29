// 纯图标按钮
import { useState } from 'react';
import { Button } from '@chrislincp/air-ui';
import { Star } from 'lucide-react';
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
      <Star size={18} fill={checked ? 'currentColor' : 'none'} />
    </Button>
  );
}
