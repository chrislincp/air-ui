// 等待用户确认
import { useState } from 'react';
import { ConfirmProvider, useConfirm, Button } from '@chrislincp/air-ui';
function Action() {
  const confirm = useConfirm();
  const [status, setStatus] = useState('');
  return (
    <>
      {' '}
      <Button
        onClick={async () => {
          const ok = await confirm({ title: '继续下载？', message: '文件大小为 120 MB。' });
          setStatus(ok ? '已确认' : '已取消');
        }}
      >
        确认下载
      </Button>{' '}
      <output>{status}</output>
    </>
  );
}
export default function Example() {
  return (
    <ConfirmProvider>
      <Action />
    </ConfirmProvider>
  );
}
