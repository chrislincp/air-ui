// 从占位到内容
import { useState } from 'react';
import { Button, Stack, Skeleton } from '@chrislincp/air-ui';

export default function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <Stack>
      <Skeleton loading={loading} style={{ height: 22, width: '55%' }}>
        <strong>风景相册</strong>
      </Skeleton>
      <Skeleton loading={loading} style={{ width: '78%' }}>
        共 3 张照片，已同步到本地。
      </Skeleton>
      <div>
        <Button onClick={() => setLoading(!loading)}>{loading ? '显示内容' : '重新加载'}</Button>
      </div>
    </Stack>
  );
}
