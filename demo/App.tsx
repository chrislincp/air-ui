import { Appearance } from './examples/use-theme/basic';
import { Suspense, useTransition, use, useEffect, useLayoutEffect, useState, useRef } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Github,
  Menu,
  Search,
  Sun,
  Moon,
  Monitor,
  Palette,
  ArrowUpRight,
  X,
  Check,
} from 'lucide-react';
import {
  CommandPalette,
  Kbd,
  Popover,
  Spinner,
  ThemeToggle,
  type AccentPreset,
  type CommandItem,
} from '../src';
import { version } from '../package.json';
import { categories, components, guides, type Doc } from './catalog';
import { Gallery, Contents, lazyPage } from './Docs';
import { Guide } from './Guide';

const Patterns = lazyPage(() => import('./Patterns'));
// Load the API renderer and the current page's examples in parallel, once per route.
const details = new Map(
  components.map((doc) => [
    doc.path,
    lazyPage(async () => {
      const [{ default: DocPage }, examples] = await Promise.all([
        import('./DocPage'),
        Promise.all(
          doc.examples.map(async ({ id, title, load }) => {
            const { default: Preview, source } = await load();
            return { id, title, Preview, source };
          }),
        ),
      ]);
      return { default: () => <DocPage doc={doc} examples={examples} /> };
    }),
  ]),
);

const accents: [AccentPreset, string, string][] = [
  ['blue', '蓝', '#0071e3'],
  ['indigo', '靛', '#5856d6'],
  ['emerald', '绿', '#1d8348'],
  ['amber', '橙', '#c95d0a'],
  ['rose', '莓', '#d92d57'],
];
const sections = [
  ['guide/start', '指南'],
  ['components', '组件'],
  ['patterns', '最佳实践'],
];
const pages: Array<Doc | (typeof guides)[number]> = [
  ...guides,
  { path: 'components', label: '组件总览', keywords: '组件列表' },
  ...components,
  { path: 'patterns', label: '组合交互与应用布局', keywords: '最佳实践 工作台 嵌套' },
];
const commands: CommandItem[] = pages.map((item) => ({
  id: item.path,
  label: item.label,
  hint: 'name' in item ? [item.name, ...item.parts].join(' · ') : '',
  keywords: [
    item.keywords,
    item.path,
    ...('group' in item ? [item.group, ...item.examples.map((x) => x.title)] : []),
  ],
  action: () => {
    location.hash = '/' + item.path;
  },
}));
function search(query: string, list: readonly CommandItem[]) {
  const q = query.toLowerCase().trim();
  if (!q) return list;
  function rank(c: CommandItem) {
    const title = [c.label, c.hint?.split(' · ')[0] ?? ''].map((s) => s.toLowerCase());
    if (title.includes(q)) return 0;
    if (title.some((s) => s.startsWith(q))) return 1;
    return 2;
  }
  return list
    .filter((c) => [c.label, c.hint, ...(c.keywords ?? [])].join(' ').toLowerCase().includes(q))
    .sort((a, b) => rank(a) - rank(b));
}
function getRoute() {
  const route = location.hash.slice(2) || 'guide/start';
  // Keep existing bookmarks to the separate button examples working.
  return route
    .replace(/^components\/icon-button(?:\/basic)?$/, 'components/button/icon')
    .replace(/^components\/link-button(?:\/basic)?$/, 'components/button/link')
    .replace(/^components\/(?:icon|link)-button\//, 'components/button/');
}

export default function App() {
  const [route, setRoute] = useState(getRoute);
  const [pending, startTransition] = useTransition();
  const [root, part, section] = route.split('/');
  const slug =
    (root === 'components' && part?.startsWith('group-')) || root === 'patterns' ? undefined : part;
  const anchor = slug ? section : part;
  const path = [root, slug].filter(Boolean).join('/');
  const page = pages.find((p) => p.path === path);
  const doc = components.find((d) => d.path === path);
  const Detail = details.get(path);
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState(false);
  const [settings, setSettings] = useState<'mode' | 'accent' | null>(null);
  const [folded, setFolded] = useState<string[]>([]);
  const modeButton = useRef<HTMLButtonElement>(null);
  const accentButton = useRef<HTMLButtonElement>(null);
  const rail = useRef<HTMLElement>(null);
  const { mode, setMode, accent, setAccent } = use(Appearance)!;
  const index = page ? pages.indexOf(page) : -1;
  const active = doc?.group;
  const Mode = mode === 'light' ? Sun : mode === 'dark' ? Moon : Monitor;
  useEffect(() => {
    const update = () => {
      const next = getRoute();
      startTransition(() => setRoute(next));
    };
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') setMobile(false);
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && !e.isComposing) {
        e.preventDefault();
        if (!document.querySelector('dialog[open]')) {
          setSettings(null);
          setMobile(false);
          setQuery(true);
        }
      }
    }
    window.addEventListener('hashchange', update);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('keydown', key);
    };
  }, []);
  useLayoutEffect(() => {
    setMobile(false);
    setSettings(null);
    if (active) setFolded((v) => v.filter((g) => g !== active));
    document.title = (doc ? doc.name + ' ' : '') + (page?.label ?? '未找到页面') + ' · Air UI';
  }, [route, active, doc, page]);
  useEffect(() => {
    const node = rail.current?.querySelector('a[aria-current]') as HTMLElement | undefined;
    if (node && rail.current) {
      const bounds = node.getBoundingClientRect(),
        box = rail.current.getBoundingClientRect();
      if (bounds.bottom > box.bottom - 12 || bounds.top < box.top + 12)
        rail.current.scrollTop += bounds.top - box.top - 80;
    }
  }, [path, mobile, active]);
  const link = (p: string, label: string, name?: string) => (
    <a
      key={p}
      href={'#/' + p}
      onClick={() => setMobile(false)}
      aria-current={p === path ? 'page' : undefined}
    >
      {name && <span>{name}</span>}
      {label}
    </a>
  );
  return (
    <>
      <header className="top">
        {pending && (
          <span className="route-loading" role="status">
            <Spinner label="" size={14} /> 正在加载文档…
          </span>
        )}
        <div className="bar">
          <button
            className="square nav-toggle"
            aria-label="文档导航"
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <a href="#/guide/start" className="wordmark">
            <svg width="34" height="32" viewBox="0 0 38 34" fill="none" aria-hidden="true">
              <use href={import.meta.env.BASE_URL + 'air-ui.svg#logo'} />
            </svg>
            Air UI
          </a>
          <a className="version" href="#/guide/changes">
            v{version}
          </a>
          <nav>
            {sections.map(([p, label]) => (
              <a href={'#/' + p} key={p} aria-current={p.startsWith(root) ? 'page' : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <button
            className="find"
            aria-label="搜索文档"
            onClick={() => {
              setMobile(false);
              setQuery(true);
            }}
          >
            <Search size={16} />
            <span>搜索文档</span>
            <Kbd>{/Mac/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</Kbd>
          </button>
          <button
            ref={modeButton}
            className="square"
            aria-label="切换外观模式"
            title="切换外观模式"
            aria-haspopup="dialog"
            aria-expanded={settings === 'mode'}
            onClick={() => setSettings(settings === 'mode' ? null : 'mode')}
          >
            <Mode size={18} />
          </button>
          <Popover
            label="外观模式"
            open={settings === 'mode'}
            width={274}
            anchor={modeButton}
            onDismiss={() => setSettings(null)}
          >
            <div className="mode-picker">
              <ThemeToggle mode={mode} onChange={setMode} size="md" />
            </div>
          </Popover>
          <button
            ref={accentButton}
            className="square accent-trigger"
            aria-label="切换主题色"
            title="切换主题色"
            aria-haspopup="dialog"
            aria-expanded={settings === 'accent'}
            onClick={() => setSettings(settings === 'accent' ? null : 'accent')}
          >
            <Palette size={19} />
          </button>
          <Popover
            label="主题色"
            open={settings === 'accent'}
            width={222}
            anchor={accentButton}
            onDismiss={() => setSettings(null)}
          >
            <div className="accent-picker">
              {accents.map(([id, title, color]) => (
                <button
                  key={id}
                  className="accent-swatch"
                  style={{ background: color }}
                  aria-label={title + '色'}
                  title={title + '色'}
                  aria-pressed={accent === id}
                  onClick={() => setAccent(id)}
                >
                  {accent === id && <Check size={16} />}
                </button>
              ))}
            </div>
          </Popover>
          <a
            className="square"
            aria-label="GitHub 仓库"
            href="https://github.com/chrislincp/air-ui"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={19} />
          </a>
        </div>
      </header>
      {mobile && <button aria-label="关闭导航" className="veil" onClick={() => setMobile(false)} />}
      <div className="frame">
        <aside className={'rail' + (mobile ? ' visible' : '')} ref={rail} aria-label="组件文档导航">
          <h3>开始使用</h3>
          {guides.map((g) => link(g.path, g.label))}
          <h3>组件</h3>
          {link('components', '组件总览')}
          {categories.map((group) => (
            <div key={group}>
              <button
                className="group"
                aria-expanded={!folded.includes(group)}
                onClick={() =>
                  setFolded((prev) =>
                    prev.includes(group) ? prev.filter((x) => x !== group) : [...prev, group],
                  )
                }
              >
                {group}
                <ChevronDown size={14} />
              </button>
              {!folded.includes(group) &&
                components
                  .filter((c) => c.group === group)
                  .map((c) => link(c.path, c.label, c.name))}
            </div>
          ))}
          <h3>最佳实践</h3>
          {link('patterns', '组合交互与应用布局')}
        </aside>
        <Suspense
          fallback={
            <main className="article" aria-busy="true">
              <Spinner label="正在加载文档" size={20} />
            </main>
          }
        >
          <main className="article" key={path} aria-busy={pending} inert={pending}>
            {Detail ? (
              <Detail />
            ) : path === 'components' ? (
              <Gallery />
            ) : path === 'patterns' ? (
              <Patterns />
            ) : page ? (
              <Guide slug={slug ?? 'start'} />
            ) : (
              <h1>
                页面已移动{' '}
                <a href="#/components">
                  查看组件 <ArrowUpRight />
                </a>
              </h1>
            )}
            {page && (
              <nav className="page-nav">
                {[index - 1, index + 1].map((i, k) =>
                  pages[i] ? (
                    <a key={i} href={'#/' + pages[i].path}>
                      {!k && <ChevronLeft />}
                      <span>
                        <small>{k ? '下一页' : '上一页'}</small>
                        {pages[i].label}
                      </span>
                      {!!k && <ChevronRight />}
                    </a>
                  ) : (
                    <span key={i} />
                  ),
                )}
              </nav>
            )}
          </main>
          <Contents key={'toc-' + path} path={path} anchor={anchor} />
        </Suspense>
      </div>
      <CommandPalette
        placeholder="搜索组件、示例或指南…"
        searchLabel="搜索文档"
        open={query}
        onClose={() => setQuery(false)}
        commands={commands}
        getResults={search}
        footer="↑ ↓ 选择　 Enter 打开　 Esc 关闭"
      />
    </>
  );
}
