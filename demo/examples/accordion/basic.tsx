// 一次展开一项
import { Accordion } from '@chrislincp/air-ui';

export default function Example() {
  return (
    <Accordion
      multiple={false}
      defaultOpenIds={['first']}
      items={[
        { id: 'first', title: '如何切换主题？', content: '使用右上角的外观菜单。' },
        { id: 'second', title: '如何搜索组件？', content: '按 ⌘ K 或 Ctrl K。' },
      ]}
    />
  );
}
