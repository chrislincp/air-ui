// 连续调整
import { useState } from 'react';
import { Slider, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <Stack>
      <Slider
        aria-label="透明度"
        min={0}
        max={100}
        value={value}
        onChange={(e) => setValue(e.target.valueAsNumber)}
      />
      <output>{value}%</output>
    </Stack>
  );
}
