// 文件大小、数量和拒收原因
import { useState } from 'react';
import { FilePicker, Stack } from '@chrislincp/air-ui';

const reasons = { type: '只接受图片', size: '单张超过 1 MB', count: '一次最多两张' };
export default function Example() {
  const [result, setResult] = useState('每次最多两张图片，每张不超过 1 MB');
  return (
    <Stack>
      <FilePicker
        multiple
        drop
        maxFiles={2}
        maxSize={1024 * 1024}
        accept="image/*"
        onFiles={(files) => setResult('已选 ' + files.length + ' 张图片')}
        onReject={(_, issues) =>
          setResult(
            issues.map(({ file, reason }) => file.name + ' · ' + reasons[reason]).join('，'),
          )
        }
      >
        选择图片文件
      </FilePicker>
      <output>{result}</output>
    </Stack>
  );
}
