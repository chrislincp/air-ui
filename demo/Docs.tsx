import { useState, useLayoutEffect, useMemo, type ReactNode } from 'react';
import { Check, Copy as CopyIcon, Code2, RotateCcw, ArrowUpRight, Link2 } from 'lucide-react';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import {
  Button,
  Badge,
  Checkbox,
  Switch,
  Kbd,
  Progress,
  Tag,
  Spinner,
  useClipboard,
  useToast,
} from '../src';
import { components, categories, type Doc } from './catalog';
import { Api } from './Api';
import { Examples } from './Examples';
import patternSource from './Examples?raw';

hljs.registerLanguage('typescript', typescript);
export const Copy = ({ text, label = '复制代码' }: { text: string; label?: string }) => {
  const { copy, copied } = useClipboard();
  const toast = useToast();
  return (
    <button
      className="square"
      aria-label={copied ? '已复制' : label}
      title={copied ? '已复制' : label}
      onClick={async () => {
        if (!(await copy(text)))
          toast.push({ title: '无法访问剪贴板，请手动复制', tone: 'warning' });
      }}
    >
      {copied ? <Check size={16} /> : <CopyIcon size={15} />}
    </button>
  );
};
export const Code = ({
  text,
  plain = false,
  copy = true,
}: {
  text: string;
  plain?: boolean;
  copy?: boolean;
}) => {
  const html = useMemo(
    () => (plain ? '' : hljs.highlight(text, { language: 'typescript' }).value),
    [text, plain],
  );
  return (
    <div className="source">
      <pre>{plain ? <code>{text}</code> : <code dangerouslySetInnerHTML={{ __html: html }} />}</pre>
      {copy && <Copy text={text} />}
    </div>
  );
};
export const Playground = ({
  example,
  path,
}: {
  example: Doc['examples'][number];
  path: string;
}) => {
  const [code, setCode] = useState(false);
  const [seed, setSeed] = useState(0);
  const { Preview, id, title, source } = example;
  return (
    <section className="sample">
      <h2 id={id}>
        {title}
        <a aria-label={'链接到' + title} href={'#/' + path + '/' + id}>
          <Link2 size={16} />
        </a>
      </h2>
      <div className="example">
        <div className="stage">
          <div className="stage-inner">
            <Preview key={seed} />
          </div>
        </div>
        <div className="tools">
          <button className="toggle" aria-expanded={code} onClick={() => setCode(!code)}>
            <Code2 size={16} />
            {code ? '收起代码' : '查看代码'}
          </button>
          <button
            className="square"
            title="重置示例"
            aria-label="重置示例"
            onClick={() => setSeed(seed + 1)}
          >
            <RotateCcw size={15} />
          </button>
          <Copy text={source} />
        </div>
        {code && <Code text={source} copy={false} />}
      </div>
    </section>
  );
};
const keyboard: Record<string, string> = {
  Select:
    '触发器聚焦后用 Home / End 定位首尾项。↑ ↓ 移动候选，Enter 选择，Esc 关闭。搜索框中的 Home / End 用于移动光标。',
  MultiSelect:
    '↑ ↓ 定位，Enter 切换选中状态。搜索内容为空时，Backspace 移除最后一个标签。Esc 关闭。',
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
  Button: ['IconButton', 'ButtonGroup', 'LinkButton'],
  VirtualList: ['InfiniteScroll', 'Table'],
  useConfirm: ['ConfirmDialog', 'Dialog'],
};
export const DocPage = ({ doc }: { doc: Doc }) => {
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
      <Code text={'import { ' + names.join(', ') + " } from '@chrislincp/air-ui';"} />
      {doc.examples.map((ex) => (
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
            <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </>
  );
};
const mini: Record<string, ReactNode> = {
  Button: (
    <Button size="sm" variant="primary">
      保存
    </Button>
  ),
  Checkbox: <Checkbox label="全选" checked onChange={() => {}} />,
  Switch: <Switch checked onChange={() => {}} />,
  Badge: (
    <Badge tone="success" dot>
      已发布
    </Badge>
  ),
  Tag: <Tag selected>React</Tag>,
  Kbd: <Kbd>⌘ K</Kbd>,
  Progress: <Progress value={65} max={100} />,
  Spinner: <Spinner />,
};
export const Gallery = () => (
  <>
    <h1>组件总览</h1>
    <p className="intro">选择组件查看示例与 API，也可以按 ⌘ K 或 Ctrl K 搜索。</p>
    <div className="mini" inert>
      {Object.entries(mini).map(([name, node]) => (
        <div key={name}>{node}</div>
      ))}
    </div>
    {categories.map((group, i) => (
      <section key={group}>
        <h2 id={'group-' + i}>{group}</h2>
        <div className="gallery">
          {components
            .filter((c) => c.group === group)
            .map((c) => (
              <a key={c.path} href={'#/' + c.path}>
                <strong>{c.name}</strong>
                {c.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
        </div>
      </section>
    ))}
  </>
);
export const Patterns = () => {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="pattern">
      <Examples />
      <details onToggle={(e) => setExpanded(e.currentTarget.open)}>
        <summary>查看完整组合源码</summary>
        {expanded && <Code text={patternSource} />}
      </details>
    </div>
  );
};
export const Contents = ({ path }: { path: string }) => {
  const [headings, setHeadings] = useState<HTMLElement[]>([]);
  const [active, setActive] = useState('');
  useLayoutEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.article h2[id]'));
    setHeadings(nodes);
    const update = () => {
      const atEnd =
        scrollY > 0 && window.innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      setActive(
        (atEnd
          ? nodes.at(-1)
          : (nodes.filter((n) => n.getBoundingClientRect().top < 132).at(-1) ?? nodes[0])
        )?.id ?? '',
      );
    };
    window.addEventListener('scroll', update, { passive: true });
    const frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
    };
  }, [path]);
  return (
    <aside className="toc">
      {headings.length > 0 && (
        <>
          <strong>本页目录</strong>
          {headings.map((n) => (
            <a
              href={'#/' + path + '/' + n.id}
              key={n.id}
              aria-current={active === n.id ? 'location' : undefined}
            >
              {n.textContent}
            </a>
          ))}
        </>
      )}
    </aside>
  );
};
