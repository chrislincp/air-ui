// 原生表单、只读与焦点
import { useRef } from 'react';
import { Button, Space, Switch } from '@chrislincp/air-ui';

export default function Example() {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <Space>
      <Switch ref={ref} name="notifications" value="yes" defaultChecked label="接收通知" />
      <Switch label="只读" checked readOnly />
      <Button size="sm" onClick={() => ref.current?.focus()}>
        聚焦通知开关
      </Button>
    </Space>
  );
}
