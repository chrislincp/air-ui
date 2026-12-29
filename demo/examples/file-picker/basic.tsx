// 点击选择或拖放图片
import { useState } from 'react';
import { FilePicker, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [text, setText] = useState('文件只保留在本地');
  return (
    <Stack>
      <FilePicker
        accept="image/*"
        drop
        multiple
        onFiles={(files) => setText(files.map((f) => f.name).join('、'))}
        onReject={() => setText('请选择图片')}
      >
        选择图片
      </FilePicker>
      <output>{text}</output>
    </Stack>
  );
}
