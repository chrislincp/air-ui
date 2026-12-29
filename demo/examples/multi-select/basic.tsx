// 已选置顶与数量上限
import { useState } from 'react';
import { MultiSelect } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [values, setValues] = useState(['杭州']);
  return (
    <MultiSelect
      label="城市"
      values={values}
      options={options}
      selectedFirst
      max={3}
      onChange={setValues}
    />
  );
}
