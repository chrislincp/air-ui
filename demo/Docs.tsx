import {
  useState,
  useLayoutEffect,
  lazy,
  Suspense,
  type ComponentType,
  type ReactNode,
} from 'react';
import { Check, Copy as CopyIcon, Code2, RotateCcw, ArrowUpRight, Link2 } from 'lucide-react';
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
import { components, categories } from './catalog';

export const lazyPage = (load: () => Promise<{ default: ComponentType }>) =>
  lazy(() =>
    load().catch((error) => {
      console.error(error);
      return {
        default: () => (
          <p role="alert">
            页面加载失败。<Button onClick={() => location.reload()}>重新加载</Button>
          </p>
        ),
      };
    }),
  );

const TextCode = ({ text }: { text: string }) => <code>{text}</code>;
const Highlight = lazy(() => import('./Highlight').catch(() => ({ default: TextCode })));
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
// The two import templates don't need the full TypeScript highlighter.
export const ImportCode = ({ names }: { names?: string[] }) => {
  const bindings = names?.join(', ');
  const source = bindings ? "'@chrislincp/air-ui'" : "'@chrislincp/air-ui/styles.css'";
  const text = bindings ? `import { ${bindings} } from ${source};` : `import ${source};`;
  return (
    <div className="source">
      <pre>
        <code>
          <span className="hljs-keyword">import</span>{' '}
          {bindings && (
            <>
              {'{ '}
              <span className="hljs-title">{bindings}</span>
              {' } '}
              <span className="hljs-keyword">from</span>{' '}
            </>
          )}
          <span className="hljs-string">{source}</span>;
        </code>
      </pre>
      <Copy text={text} />
    </div>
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
  const fallback = <TextCode text={text} />;
  return (
    <div className="source">
      <pre>
        {plain ? (
          fallback
        ) : (
          <Suspense fallback={fallback}>
            <Highlight text={text} />
          </Suspense>
        )}
      </pre>
      {copy && <Copy text={text} />}
    </div>
  );
};
export interface Example {
  id: string;
  title: string;
  source: string;
  Preview: ComponentType;
}

export const Playground = ({ example, path }: { example: Example; path: string }) => {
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
export const Contents = ({ path, anchor }: { path: string; anchor?: string }) => {
  // The article and its headings mount together after the route chunk resolves.
  useLayoutEffect(() => {
    const el = anchor && document.getElementById(anchor);
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [path, anchor]);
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
