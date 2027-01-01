import { Icon } from '../src';
import { ImportCode, Playground, type Example } from './Docs';
import { Api } from './Api';
import { components, type Doc } from './catalog';

const keyboard: Record<string, string> = {
  DateRangePicker: '方向键移动一天或一周，Home 和 End 移到周首或周末。PageUp 和 PageDown 翻月，按住 Shift 翻年。Enter 或空格选中日期，选择同一天两次可查看单日。Tab 前往应用，Esc 放弃本次选择。',
  Tabs: '左右方向键切换可用标签，Home / End 跳到首尾，Delete 关闭允许关闭的标签。',
  Select:
    '触发器聚焦后用 Home / End 定位首尾项。↑ ↓ 移动候选，Enter 选择，Esc 关闭。搜索框中的 Home / End 用于移动光标。',
  MultiSelect:
    '↑ ↓ 定位，Enter 切换选中状态。允许移除且搜索内容为空时，Backspace 移除末尾标签。Esc 关闭。',
  Dialog: '打开时焦点进入弹窗。可关闭时按 Esc 退出，关闭后焦点返回触发元素。',
  CommandPalette: '输入关键词过滤，↑ ↓ 切换命令，Enter 执行，Esc 关闭。',
  DropdownMenu: '用 ↑ ↓ 切换菜单项，Home / End 跳到首尾，Esc 关闭。',
  AutoComplete: '输入文字过滤候选，↑ ↓ 移动，Enter 确认，Esc 退出。',
  Image: '预览时用 ← → 切换图片，Esc 退出预览。',
};
const related: Record<string, string[]> = {
  Select: ['MultiSelect', 'AutoComplete', 'DropdownMenu'],
  MultiSelect: ['Select', 'AutoComplete'],
  Dialog: ['ConfirmDialog', 'Drawer', 'useConfirm'],
  Button: ['ButtonGroup', 'CopyButton', 'ToggleGroup'],
  VirtualList: ['InfiniteScroll', 'Table'],
  useConfirm: ['ConfirmDialog', 'Dialog'],
};
export default function DocPage({ doc, examples }: { doc: Doc; examples: Example[] }) {
  const names = [doc.name, ...doc.parts];
  const others = components
    .filter((c) => related[doc.name]?.includes(c.name) ?? (c.group === doc.group && c !== doc))
    .slice(0, 3);
  return (
    <>
      <div className="crumb">
        <a href="#/components">组件</a>　/　{doc.group}
      </div>
      <h1>
        {doc.name} <span>{doc.label}</span>
      </h1>
      <p className="intro">{doc.desc}</p>
      <ImportCode names={doc.name === 'Button' ? ['Button'] : names} />
      {examples.map((ex) => (
        <Playground path={doc.path} example={ex} key={ex.id} />
      ))}
      {keyboard[doc.name] && (
        <>
          <h2 id="keyboard">键盘交互</h2>
          <p>{keyboard[doc.name]}</p>
        </>
      )}
      <Api names={names} />
      <h2 id="related">相关组件</h2>
      <div className="related">
        {others.map((o) => (
          <a key={o.path} href={'#/' + o.path}>
            {o.name} · {o.label}
            <Icon name="ArrowUpRight" size={14} />
          </a>
        ))}
      </div>
    </>
  );
}
