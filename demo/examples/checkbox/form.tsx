// 原生表单与默认选中
import { useState } from 'react';
import { Button, Checkbox, Space, Stack } from '@chrislincp/air-ui';

export default function Example() {
  const [text, setText] = useState('');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setText(new FormData(event.currentTarget).getAll('format').join('、') || '未选择');
      }}
      onReset={() => setText('')}
    >
      <Stack>
        <Space>
          <Checkbox name="format" value="PDF" defaultChecked label="PDF" />
          <Checkbox name="format" value="图片" label="图片" />
          <Checkbox label="视频" disabled />
        </Space>
        <Space>
          <Button type="submit">读取格式</Button>
          <Button type="reset" variant="ghost">
            重置
          </Button>
          <output>{text}</output>
        </Space>
      </Stack>
    </form>
  );
}
