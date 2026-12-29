// 自定义标签
import { useState } from 'react';
import { MultiSelect } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [values, setValues] = useState(['上海', '杭州']);
  return (
    <MultiSelect
      label="地点"
      values={values}
      options={options}
      renderTag={(city) => '目的地 · ' + city}
      onChange={setValues}
    />
  );
}
