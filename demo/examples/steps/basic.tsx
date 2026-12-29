// 分步操作
import { useState } from 'react';
import { Button, Steps, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [step, setStep] = useState(0);
  return (
    <Stack>
      <Steps current={step} items={['选择文件', '确认内容', '完成']} />
      <Button onClick={() => setStep((step + 1) % 3)}>
        {step === 2 ? '重新开始' : '下一步'}
      </Button>
    </Stack>
  );
}
