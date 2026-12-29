// 分区操作
import { useState } from 'react';
import { Section, Button, Input } from '@chrislincp/air-ui';

export default function Example() {
  const [name, setName] = useState('Alex');
  return (
    <Section
      heading="个人资料"
      actions={
        <Button size="sm" onClick={() => setName('')}>
          清空
        </Button>
      }
    >
      <Input aria-label="昵称" value={name} onChange={(e) => setName(e.target.value)} />
    </Section>
  );
}
