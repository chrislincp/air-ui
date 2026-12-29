// 占位、禁用与不可选项
import { useState } from 'react';
import { Stack, Select } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState<string>();
  return (
    <Stack>
      <Select
        label="可选城市"
        value={value}
        onChange={setValue}
        placeholder="请选择城市"
        options={[
          { label: '杭州', value: '杭州' },
          { label: '南京', value: '南京', disabled: true },
        ]}
      />
      <Select label="已锁定" disabled value={value} onChange={setValue} options={options} />
    </Stack>
  );
}
