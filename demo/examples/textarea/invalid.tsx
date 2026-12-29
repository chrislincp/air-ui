// 错误提示
import { useState } from 'react';
import { Field, Textarea } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState('');
  const invalid = !value.trim();
  return (
    <Field label="反馈内容" htmlFor="feedback" required error={invalid && '请填写反馈内容'}>
      <Textarea
        id="feedback"
        required
        value={value}
        invalid={invalid}
        onChange={(e) => setValue(e.target.value)}
      />
    </Field>
  );
}
