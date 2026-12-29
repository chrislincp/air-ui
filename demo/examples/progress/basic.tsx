// 确定与不确定进度
import { Progress, Stack } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Stack>
      <Progress label="下载中 · 68%" max={100} value={68} />
      <Progress label="正在准备" />
    </Stack>
  );
}
