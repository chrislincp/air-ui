// 锚点与焦点恢复
import { useState, useRef } from 'react';
import { Button, Popover } from '@chrislincp/air-ui';

export default function Example() {
  const anchor = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button ref={anchor} onClick={() => setOpen(!open)}>
        更多信息
      </Button>
      <Popover anchor={anchor} open={open} onDismiss={() => setOpen(false)} label="详情">
        上次更新于今天。
        <Button size="sm" onClick={() => setOpen(false)}>
          知道了
        </Button>
      </Popover>
    </>
  );
}
