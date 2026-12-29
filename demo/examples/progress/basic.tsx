// 确定与不确定进度
import { useState } from 'react';
import { Button, Progress, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [value, setValue] = useState(40);
  return (
    <Stack>
      <Progress label={'下载中 · ' + value + '%'} max={100} value={value} />
      <Progress label="正在准备" />
      <div>
        <Button onClick={() => setValue(value === 100 ? 0 : value + 20)}>
          {value === 100 ? '重新开始' : '增加进度'}
        </Button>
      </div>
    </Stack>
  );
}
