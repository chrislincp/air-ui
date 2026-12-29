// 卡片式单选
import { useState } from 'react';
import { Radio, Space } from '@chrislincp/air-ui';
const options = ['杭州', '上海', '北京', '南京'].map((value) => ({ label: value, value }));
export default function Example() {
  const [value, setValue] = useState('杭州');
  return (
    <Space>
      {options.map((o) => (
        <Radio
          key={o.value}
          name="destination"
          label={o.label}
          card
          checked={value === o.value}
          onChange={() => setValue(o.value)}
        />
      ))}
    </Space>
  );
}
