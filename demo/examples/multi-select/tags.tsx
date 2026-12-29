// 收起标签和隐藏移除按钮
import { useState } from 'react';
import { MultiSelect, Stack, Switch } from '@chrislincp/air-ui';

const options = ['文档', '照片', '视频', '音频', '压缩包'].map((value) => ({
  value,
  label: value,
}));
export default function Example() {
  const [values, setValues] = useState(['文档', '照片', '视频', '音频']);
  const [search, setSearch] = useState(false);
  return (
    <Stack>
      <MultiSelect
        size="sm"
        label="文件类型"
        values={values}
        options={options}
        placeholder="选择文件类型"
        invalid={!values.length}
        maxTagCount={2}
        removable={false}
        clearable={false}
        searchable={search}
        filterOption={(option, q) => option.label.startsWith(q.trim())}
        onChange={setValues}
      />
      <Switch label="按开头搜索" checked={search} onChange={setSearch} />
      <small>打开列表可取消勾选。已选 {values.length} 项。</small>
    </Stack>
  );
}
