// 自定义定位浮层
import { useState, useRef, useId } from 'react';
import { Button, DropdownPopup } from '@chrislincp/air-ui';

export default function Example() {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <Button ref={anchor} onClick={() => setOpen(!open)}>
        更多信息
      </Button>
      <DropdownPopup
        id={id}
        role="group"
        anchor={anchor}
        open={open}
        onDismiss={() => setOpen(false)}
        label="详情"
      >
        <div style={{ padding: 12 }}>附近有 3 个地点。</div>
      </DropdownPopup>
    </>
  );
}
