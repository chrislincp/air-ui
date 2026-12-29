// 消息位置与语义
import { ToastProvider, useToast, Button, Space } from '@chrislincp/air-ui';
function Actions() {
  const toast = useToast();
  return (
    <Space>
      <Button onClick={() => toast.push({ tone: 'success', title: '保存成功' })}>
        成功消息
      </Button>
      <Button
        onClick={() => toast.push({ tone: 'warning', title: '请填写标题', durationMs: 5000 })}
      >
        警告消息
      </Button>
    </Space>
  );
}
export default function Example() {
  return (
    <ToastProvider position="top-right">
      <Actions />
    </ToastProvider>
  );
}
