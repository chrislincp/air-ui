import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, ConfirmDialog, Dialog, Drawer } from '../entry';

const Example = () => {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [drawer, setDrawer] = useState(false);
  return (
    <main style={{ minHeight: '240vh', textAlign: 'center', paddingTop: '30vh' }}>
      <Button onClick={() => setOpen(true)}>查看记录</Button>
      <Button onClick={() => setDrawer(true)}>筛选</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="记录"
        footer={<Button onClick={() => setConfirm(true)}>确认选择</Button>}
      >
        {Array.from({ length: 60 }, (_, i) => <p key={i}>记录 {i + 1}</p>)}
        <ConfirmDialog
          open={confirm}
          title="确认选择"
          message="保留当前选择吗？"
          onCancel={() => setConfirm(false)}
          onConfirm={() => setConfirm(false)}
        />
      </Dialog>
      <Drawer open={drawer} title="筛选" onClose={() => setDrawer(false)}>全部记录</Drawer>
    </main>
  );
};

createRoot(document.getElementById('root')!).render(<StrictMode><Example /></StrictMode>);
