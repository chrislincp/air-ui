// 开关状态
import { useState } from 'react';
import { Switch, Space } from '@chrislincp/air-ui';

export default function Example() {
  const [checked, setChecked] = useState(true);
  return (
    <Space>
      <Switch label="自动保存" checked={checked} onChange={setChecked} />
      <Switch label="跟随设置" checked={checked} disabled onChange={setChecked} />
    </Space>
  );
}
