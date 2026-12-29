// 清空、校验和加载
import { useState } from 'react';
import { Field, Select, Stack, Switch } from '@chrislincp/air-ui';

const options = [
  { value: 'archived', label: '已归档', disabled: true },
  { value: 'open', label: '进行中' },
  { value: 'done', label: '已完成' },
];

export default function Example() {
  const [value, setValue] = useState<string | undefined>('open');
  const [loading, setLoading] = useState(false);
  return (
    <Stack>
      <Field htmlFor="project-status" label="项目状态" required error={!value && '请选择项目状态'}>
        <Select
          id="project-status"
          size="sm"
          label="项目状态"
          value={value}
          options={options}
          onChange={setValue}
          searchable
          invalid={!value}
          loading={loading}
          onClear={() => setValue(undefined)}
        />
      </Field>
      <Switch label="加载中" checked={loading} onChange={setLoading} />
    </Stack>
  );
}
