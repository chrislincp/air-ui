// 为图标提供可读标签
import { useState } from 'react';
import { IconButton } from '@chrislincp/air-ui';
import { Star } from 'lucide-react';
export default function Example() {
  const [checked, setChecked] = useState(true);
  return (
    <IconButton
      label={checked ? '取消收藏' : '收藏'}
      aria-pressed={checked}
      onClick={() => setChecked(!checked)}
    >
      <Star size={18} fill={checked ? 'currentColor' : 'none'} />
    </IconButton>
  );
}
