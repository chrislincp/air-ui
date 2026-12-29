// 可关闭提示
import { useState } from 'react';
import { NoticeBanner, Button } from '@chrislincp/air-ui';

export default function Example() {
  const [shown, setShown] = useState(true);
  return shown ? (
    <NoticeBanner tone="info" title="版本更新" onDismiss={() => setShown(false)}>
      新版本支持键盘导航。
    </NoticeBanner>
  ) : (
    <Button onClick={() => setShown(true)}>再次显示</Button>
  );
}
