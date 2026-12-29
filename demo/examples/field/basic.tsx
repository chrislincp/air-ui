// 说明与错误提示
import { useState } from 'react';
import { Field, Input } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState('杭州');
  return (
    <Field
      label="项目名称"
      htmlFor="project-title"
      required
      hint="最多输入 16 个字符"
      error={!value.trim() ? '请输入项目名称' : undefined}
    >
      <Input
        id="project-title"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={16}
        invalid={!value.trim()}
      />
    </Field>
  );
}
