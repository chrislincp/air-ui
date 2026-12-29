// 组合一组相关操作
import { useState } from 'react';
import { Button, ButtonGroup } from '@chrislincp/air-ui';

export default function Example() {
  const [zoom, setZoom] = useState(100);
  return (
    <ButtonGroup aria-label="缩放">
      <Button onClick={() => setZoom((z) => Math.max(10, z - 10))}>−</Button>
      <Button onClick={() => setZoom(100)}>{zoom}%</Button>
      <Button onClick={() => setZoom((z) => z + 10)}>+</Button>
    </ButtonGroup>
  );
}
