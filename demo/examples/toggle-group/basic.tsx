// 多选模式
import { useState } from 'react';
import { ToggleGroup } from '@chrislincp/air-ui';

export default function Example() {
  const [values, setValues] = useState(['周一']);
  return (
    <ToggleGroup
      label="日期"
      multiple
      values={values}
      options={['周一', '周二', '周三'].map((value) => ({ label: value, value }))}
      onChange={setValues}
    />
  );
}
