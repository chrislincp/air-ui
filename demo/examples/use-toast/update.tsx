// 常驻消息、更新与关闭
import { useRef } from 'react';
import { Button, Space, ToastProvider, useToast } from '@chrislincp/air-ui';

function Actions() {
  const toast = useToast();
  const id = useRef<number | null>(null);
  return (
    <Space>
      <Button
        onClick={() => {
          if (id.current !== null) toast.dismiss(id.current);
          id.current = toast.push({ title: '正在导出文件…', loading: true });
        }}
      >
        开始导出
      </Button>
      <Button
        onClick={() => {
          if (id.current !== null)
            toast.update(id.current, {
              title: '导出完成',
              tone: 'success',
              loading: false,
              durationMs: 3000,
            });
        }}
      >
        标为完成
      </Button>
      <Button
        variant="ghost"
        onClick={() => {
          if (id.current !== null) toast.dismiss(id.current);
          id.current = null;
        }}
      >
        关闭消息
      </Button>
    </Space>
  );
}

export default function Example() {
  return (
    <ToastProvider position="bottom-right">
      <Actions />
    </ToastProvider>
  );
}
