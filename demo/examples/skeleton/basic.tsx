// 占位段落
import { Stack, Skeleton } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Stack>
      <Skeleton style={{ height: 22, width: '55%' }} />
      <Skeleton />
      <Skeleton style={{ width: '78%' }} />
    </Stack>
  );
}
