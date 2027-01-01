import { Code, Copy, ImportCode, Playground, lazyPage } from './Docs';
import ButtonExample from './examples/button/basic';
import buttonSource from './examples/button/basic?raw';
import { Icon, Accordion } from '../src';
import tokens from '../src/styles/tokens.css?raw';

const MotionGuide = lazyPage(() => import('./MotionGuide'));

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
    <p className="intro">
      在右上角切换浅色、深色或跟随系统。用旁边的调色板单独更换主题色，所有示例会同步更新。
    </p>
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
    <p>
      基础状态过渡使用 --air-duration-fast 或 --air-duration-base，搭配 --air-ease。查看
      <a href="#/guide/motion">动效规范</a>并调整预览速度。
    </p>
    <Code plain text={tokens.slice(0, tokens.indexOf('/* Z-index')).trim() + '\n}'} />
  </>
);
export const Guide = ({ slug }: { slug: string }) => {
  if (slug === 'motion') return <MotionGuide />;
  if (slug === 'theme') return theme;
  if (slug === 'changes')
    return (
      <>
        <h1>更新日志</h1>
        <h2 id="current">1.2.0</h2>
        <p>
          新增 <a href="#/components/date-range-picker">DateRangePicker 日期范围选择器</a>，支持跨月选择、快捷区间、键盘操作和单日查询。
          ThemeToggle 可自定义跟随系统的选项文字。
        </p>
        <p>
          修复打开日历或说明浮层时，搜索快捷键会将焦点移到页面搜索框的问题。
        </p>
        <h2>1.1.0</h2>
        <p>
          新增 <a href="#/components/timeline">Timeline 时间线</a>，按传入顺序展示事件，可自定义时间标签、节点和内容。
        </p>
        <p>
          新增 <a href="#/components/highlight-text">HighlightText 关键词高亮</a>，支持单个或多个关键词。
          匹配时忽略大小写，同一位置优先展示较长的匹配结果。
        </p>
        <h2>1.0.5</h2>
        <p>
          独立使用的 <a href="#/components/spinner">Spinner</a> 跟随主题强调色，按钮内的加载指示器跟随按钮文字颜色。
        </p>
        <h2>1.0.4</h2>
        <p>
          打开弹窗或抽屉后，滚动到列表边缘时背景页面保持原位。嵌套弹窗按 Esc 只关闭最上层，最后一层关闭后页面恢复滚动。
        </p>
        <h2>1.0.3</h2>
        <p>
          <a href="#/components/icon">图标目录</a>新增 11 个图标，包含双向切换、列表筛选、取消置顶和盾牌。
          <code>Home</code>、<code>Loader2</code>、<code>TriangleAlert</code> 和 <code>Unlock</code>
          支持直接使用和搜索。目录中同一图标只展示一次。
        </p>
        <h2>1.0.2</h2>
        <p>
          新增 <a href="#/components/icon">Icon 图标</a> 和可搜索的图标目录。通过 <code>iconList</code>
          读取全部图标，用 <code>isIconName</code> 校验名称。单选和多选的选项支持 <code>icon</code>。
        </p>
        <p>
          <a href="#/components/reorder-list">ReorderList</a> 可用 <code>showMoveButtons={'{false}'}</code>
          隐藏上移和下移按钮，聚焦手柄后可以用上下方向键排序。
        </p>
        <p>修复深色模式下单选框偏亮的问题。单选和复选使用相同的主题色，系统强制颜色模式保留原生单选框。</p>
        <p>修复加载提示等弹窗自动获得焦点时出现的粗轮廓。弹窗内的按钮和输入框仍保留键盘焦点提示。</p>
        <p>
          导航分开显示名称和数量，复选框加强未选轮廓与键盘焦点，排序列表显示拖拽落点。
          侧栏、复选、单选、页签及排序列表可单独指定 <code>size="sm"</code>。
          页签可用 <code>variant="segmented"</code>，多选可用 <code>hintPosition="below"</code> 换行显示说明。
          重复出现的移除按钮可选 <code>variant="danger-ghost"</code>。
        </p>
        <h2>1.0.1</h2>
        <p>
          按钮新增 xs 尺寸和<a href="#/components/button/compact">紧凑模式</a>。
          在页面或工具栏上设置 <code>data-air-density="compact"</code> 即可启用，原有按钮默认尺寸保持不变。
        </p>
        <h2>1.0.0</h2>
        <p>
          组件库支持通过 npm 安装。文档按需加载示例和源码，表格、选择器和通知统一使用 Spinner
          提示加载状态。
        </p>
        <p>
          新增<a href="#/guide/motion">动效规范</a>
          ，统一弹层进出、选中标记、图片切换和列表排序等动效，支持全局关闭。Skeleton 新增 loading
          属性。
        </p>
        <p>
          Button 支持纯图标和链接，保留 IconButton 和
          LinkButton。改进了输入框的聚焦、清空和错误提示。
        </p>
        <p>
          ButtonProps 现在涵盖按钮与链接两种类型。原来用 interface 继承 ButtonProps
          的封装组件可改为继承 NativeButtonProps。
        </p>
        <p>
          选择器支持加载和错误状态，多选可以折叠标签。表格支持排序和选中行，标签页支持独立内容和关闭。弹窗及抽屉可按需销毁内容。消息可按
          ID 更新，文件选择可限制大小与数量。
        </p>
        <p>
          Checkbox 与 Switch 支持原生表单与 ref。Switch 现在使用带 switch
          角色的复选框，按元素类型查找开关的代码需要调整。
        </p>
        <h2 id="v0-2-0">0.2.0</h2>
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
              content:
                '使用 npm install --save-exact @chrislincp/air-ui@1.2.0 并提交项目的锁文件。',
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
          浏览组件 <Icon name="ArrowRight" size={15} />
        </a>
      </div>
      <h2 id="install">快速开始</h2>
      <p>在已安装 React 19 和 React DOM 19 的项目中安装组件库和图标库。</p>
      <Code plain text="npm install @chrislincp/air-ui lucide-react" />
      <h2 id="styles">引入样式</h2>
      <p>
        在应用入口加载一次组件样式。需要全局重置时先引入 <code>reset.css</code>。
      </p>
      <ImportCode />
      <Playground
        path="guide/start"
        example={{
          id: 'basic',
          Preview: ButtonExample,
          source: buttonSource,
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
