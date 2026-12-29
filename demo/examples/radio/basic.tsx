// 单选组
import { useState } from 'react';
import { RadioGroup } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState('杭州');
  return <RadioGroup label="城市" options={options} value={value} onChange={setValue} />;
}
