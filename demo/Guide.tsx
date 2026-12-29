import { ArrowRight } from 'lucide-react';
import { Code, Copy, Playground } from './Docs';
import { components } from './catalog';
import { Accordion } from '../src';
import tokens from '../src/styles/tokens.css?raw';

const colors: Record<string, string> = {
  bg: '画布',
  panel: '面板',
  'surface-recessed': '下凹表面',
  line: '边框',
  text: '正文',
  muted: '次要文字',
  accent: '强调色',
  gold: '高亮',
  success: '成功',
  warning: '警告',
  danger: '危险',
  'accent-soft': '选中背景',
};
const theme = (
  <>
    <h1>主题定制</h1>
    <p className="intro">打开右上角的外观菜单，切换明暗模式和强调色。所有示例会跟随页面更新。</p>
    <h2 id="mode">外观与强调色</h2>
    <p>
      在根组件中调用 <a href="#/components/use-theme">useTheme</a>。已有主题管理时，可直接在 html
      元素上设置 data-theme 和 data-accent。
    </p>
    <Code
      text={
        "import { useTheme } from '@chrislincp/air-ui';\n\nexport default function App() {\n  const { toggleTheme } = useTheme({ defaultMode: 'system', defaultAccent: 'indigo' });\n  return <button onClick={toggleTheme}>切换外观</button>;\n}"
      }
    />
    <h2 id="colors">色彩</h2>
    <p>点击复制图标获取可直接使用的 CSS 变量。</p>
    <div className="palette">
      {Object.entries(colors).map(([key, label]) => (
        <div key={key}>
          <i style={{ background: 'var(--air-' + key + ')' }} />
          <span>
            {label}
            <code>--air-{key}</code>
          </span>
          <Copy label={'复制' + label} text={'var(--air-' + key + ')'} />
        </div>
      ))}
    </div>
    <h2 id="type">排版与间距</h2>
    <p>
      正文使用系统字体，代码使用等宽字体。组件布局可以用 Space 与 Stack 组合，间距可通过 gap 调整。
    </p>
    {['2xl', 'xl', 'lg', 'base', 'sm'].map((size) => (
      <p key={size} style={{ fontSize: 'var(--air-text-' + size + ')', color: 'var(--air-text)' }}>
        轻盈的界面　Air UI · {size}
      </p>
    ))}
    <h2 id="shape">圆角、阴影与动效</h2>
    <div className="surfaces">
      {['sm', 'card', 'float'].map((s, i) => (
        <div
          key={s}
          style={{
            boxShadow: 'var(--air-shadow-' + s + ')',
            borderRadius: 'var(--air-radius-' + ['sm', 'lg', 'xl'][i] + ')',
          }}
        >
          {s}
        </div>
      ))}
    </div>
    <p>基础状态过渡使用 --air-duration-fast 或 --air-duration-base，搭配 --air-ease。</p>
    <Code plain text={tokens.slice(0, tokens.indexOf('/* Z-index')).trim() + '\n}'} />
  </>
);
export const Guide = ({ slug }: { slug: string }) => {
  if (slug === 'theme') return theme;
  if (slug === 'changes')
    return (
      <>
        <h1>更新日志</h1>
        <p>这里记录源码版本。版本号与 npm 发布状态分别维护。</p>
        <h2 id="current">0.2.0</h2>
        <p>
          新增自动补全、数字输入、浮层、文件选择、应用布局和动态高度列表。样式重置改为单独引入，组件与
          Hooks 提供独立文档。
        </p>
        <h2 id="initial">0.1.0</h2>
        <p>引入基础表单、选择器、对话框、主题与命令面板。</p>
      </>
    );
  if (slug === 'faq')
    return (
      <>
        <h1>常见问题</h1>
        <Accordion
          defaultOpenIds={['css']}
          items={[
            {
              id: 'css',
              title: '组件没有样式怎么办？',
              content:
                '在应用入口引入 @chrislincp/air-ui/styles.css。只导入 tokens.css 不会加载组件样式。',
            },
            {
              id: 'providers',
              title: '消息和确认操作需要哪些 Provider？',
              content:
                '在调用 useToast 和 useConfirm 的组件外分别放置 ToastProvider 和 ConfirmProvider。',
            },
            {
              id: 'theme',
              title: '需要替换现有主题吗？',
              content:
                '无需替换。让已有主题在根节点同步 data-theme 即可。全局 reset.css 与旧版变量 compat.css 均按需引入。',
            },
            {
              id: 'install',
              title: '如何锁定版本？',
              content: '在 Git 安装地址后追加 # 和完整的提交 SHA，并提交项目的锁文件。',
            },
          ]}
        />
      </>
    );
  return (
    <>
      <div className="welcome">
        <div className="art" aria-hidden="true">
          <svg viewBox="0 0 330 250" fill="none">
            <defs>
              <linearGradient id="sky" x2=".85" y2="1">
                <stop stopColor="white" />
                <stop offset=".48" stopColor="var(--air-accent)" stopOpacity=".5" />
                <stop offset="1" stopColor="var(--air-accent)" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d="M21 141 Q8 132 24 124 L148 54 Q166 44 184 53 L308 118 Q323 126 308 135 L181 207 Q164 216 145 206Z"
                fill="url(#sky)"
                stroke="white"
                strokeWidth="1.2"
                opacity={1 - i * 0.13}
                transform={'translate(0 ' + (35 - i * 26) + ')'}
              />
            ))}
            <path
              d="m113 109 24-51 78 7-18 10-46-5-14 29zM151 104l11-23 36 4z"
              fill="white"
              opacity=".9"
            />
          </svg>
        </div>
        <h1>Air UI</h1>
        <p>面向网站和桌面工具的 React 组件库</p>
        <a href="#/components">
          浏览组件 <ArrowRight size={15} />
        </a>
      </div>
      <h2 id="install">快速开始</h2>
      <p>准备 React 19、React DOM 19 和 lucide-react。当前版本从 GitHub 安装，需要本机支持 Git。</p>
      <Code plain text="npm install github:chrislincp/air-ui lucide-react" />
      <h2 id="styles">引入样式</h2>
      <p>
        在应用入口加载一次组件样式。需要全局重置时先引入 <code>reset.css</code>。
      </p>
      <Code text={"import '@chrislincp/air-ui/styles.css';"} />
      <Playground
        path="guide/start"
        example={{
          ...components.find((c) => c.name === 'Button')!.examples[0],
          title: '第一个示例',
        }}
      />
      <p>
        试试切换右上角的主题，或查看 <a href="#/components/button">Button 按钮</a> 的完整 API。
      </p>
      <h2 id="patterns">组合使用</h2>
      <p>
        想把表单、弹窗和列表放到同一个页面？打开 <a href="#/patterns">组合交互与应用布局</a>
        ，体验完整的交互流程。
      </p>
      <p>
        源码采用 <a href="https://github.com/chrislincp/air-ui/blob/main/LICENSE">MIT 许可证</a> ·{' '}
        <a href="./THIRD_PARTY_NOTICES.txt">文档站第三方声明</a>
      </p>
    </>
  );
};
