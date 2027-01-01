import type { ComponentType } from 'react';
import type * as Air from '../src';

type Entry = [keyof typeof Air, string, string, string?, (keyof typeof Air)[]?];
const groups: Record<string, Entry[]> = {
  通用: [
    [
      'Button',
      '按钮',
      '用 Button 触发操作。仅显示图标时加 iconOnly 和 aria-label，传入 href 时渲染为原生链接。',
      '操作 提交 图标按钮 链接按钮 跳转 href',
      ['IconButton', 'LinkButton'],
    ],
    [
      'Icon',
      '图标',
      '统一使用内置图标。装饰图标默认对读屏隐藏，独立表达含义时传入 label。',
      '图标库 lucide 下载 拖拽 箭头',
      ['iconList', 'isIconName'],
    ],
    ['ButtonGroup', '按钮组', '把同一对象的关联操作并排放置。'],
    ['CopyButton', '复制按钮', '点击后写入剪贴板，并反馈操作结果。需要 HTTPS 或 localhost。'],
    ['Kbd', '快捷键', '标注按键组合。实际快捷键由应用注册。', '键盘'],
  ],
  布局: [
    [
      'AppShell',
      '应用布局',
      '组合侧栏和内容区。通过 --air-rail-width 调整栏宽。',
      '工作台',
      ['Main', 'PageContent'],
    ],
    [
      'Sidebar',
      '侧边栏',
      '分组展示页面入口，并突出当前页面。',
      '菜单 导航',
      ['SidebarHeader', 'SidebarFooter', 'NavGroup', 'NavItem'],
    ],
    ['PageHeader', '页头', '将标题和主要操作排列在同一行。'],
    ['Section', '分区', '将相关内容放在小标题和操作区下方。'],
    ['Space', '水平间距', '横向排列控件，空间不足时换行。'],
    ['Stack', '垂直堆叠', '为表单和内容块提供一致的纵向间距。'],
    ['Toolbar', '工具栏', '组合搜索、过滤和批量操作。'],
    ['Divider', '分割线', '区分相邻内容，可插入一段短文字。'],
  ],
  导航: [
    ['Tabs', '标签页', '在同一位置切换内容，支持禁用、关闭和自定义面板。', '选项卡 页签'],
    ['SegmentedControl', '分段控制器', '在少量互斥的视图或模式之间切换。', '切换'],
    ['DropdownMenu', '下拉菜单', '收起低频操作。使用方向键移动，回车执行。', '更多'],
    [
      'CommandPalette',
      '命令面板',
      '集中搜索页面或执行命令。可用 getResults 替换默认匹配。',
      '快捷 搜索 cmd',
    ],
    ['Steps', '步骤条', '标记流程的当前位置，current 从 0 开始。'],
  ],
  数据录入: [
    ['Field', '表单字段', '组合标签、说明和错误信息。通过 htmlFor 关联输入框。', '校验'],
    ['Input', '输入框', '输入单行文本，支持前后缀、清空和密码显示。', '密码 文本'],
    [
      'InputNumber',
      '数字输入框',
      '编辑时保留未完成的数字，离焦或回车时应用范围和精度。',
      '步进 数值',
    ],
    ['DateRangePicker', '日期范围选择器', '选择包含首尾的自然日范围，支持快捷区间、单日和跨月选择。点击应用才提交。', '日历 日期选择 开始日期 结束日期 日期区间 RangePicker Calendar'],
    ['SearchInput', '搜索框', '输入搜索关键词，可为单个搜索框指定聚焦快捷键。'],
    ['Textarea', '文本域', '编辑多行内容，支持原生行数和长度限制。', '多行输入'],
    [
      'AutoComplete',
      '自动补全',
      '输入时展示匹配候选。开启 selectionOnly 后仅提交已确认的选项。',
      '联想 搜索',
    ],
    [
      'Select',
      '选择器',
      '从候选项中选择一个值。适合长列表、关键词过滤和弹窗内选择。',
      '下拉框 下拉选择 单选 搜索 城市 选择器与多选',
    ],
    [
      'MultiSelect',
      '多选选择器',
      '连续勾选多个选项，以标签呈现结果。可限制选择数和显示的候选数。',
      '下拉框 多选标签',
    ],
    ['Checkbox', '复选框', '控制一个独立选项，或通过半选状态表示部分选中。', '勾选 全选'],
    ['Radio', '单选框', '从一组可见选项中选择一项。', '单选组', ['RadioGroup']],
    ['Switch', '开关', '即时切换一个设置。', '切换'],
    ['Slider', '滑动输入条', '在连续的数值区间内快速调整。使用原生 range 事件。', '滑块 拖动'],
    ['ToggleGroup', '切换按钮组', '使用按钮展示一组可单选或多选的状态。'],
    [
      'FilePicker',
      '文件选择',
      '点击或拖入本地文件，可限制类型、大小和数量。应用负责读取和上传。',
      '上传 拖放',
    ],
  ],
  数据展示: [
    ['Timeline', '时间线', '按传入顺序串联事件。调用方负责排序、分组与操作。可用 --air-timeline-label-width 和 --air-timeline-gap 调整标签宽度与间距。', '日志 活动 时间轴 历史'],
    ['HighlightText', '关键词高亮', '在纯文本中标出一个或多个词，忽略大小写，保留原始内容。同一位置优先匹配较长的词，空关键词会被忽略。', '搜索 命中 标注'],
    ['Badge', '徽章', '用简短文字和颜色标记状态。', '标记'],
    [
      'Tag',
      '标签',
      '默认只展示内容。传入 onSelect 可切换选中状态，传入 onRemove 才会显示移除按钮。',
    ],
    ['Card', '卡片', '组织独立内容，可附加标题、操作和页脚。'],
    ['StatCard', '统计卡片', '突出一个数值及其背景信息。'],
    ['Table', '表格', '支持原生表格和数据行两种用法，可按列排序、勾选行并展示加载与空状态。'],
    ['Descriptions', '描述列表', '按列展示一组名称和值。', '详情'],
    [
      'Image',
      '图片',
      '支持占位、加载失败回退和多图预览。预览索引设为 -1 时关闭。',
      '预览 大图',
      ['ImagePreview'],
    ],
    ['Accordion', '手风琴', '组合一系列可展开的条目。支持同时打开多项。', '折叠 FAQ'],
    ['Collapse', '折叠面板', '按需展开内容。默认保留内部控件状态。'],
    ['EmptyState', '空状态', '解释为什么没有内容，并提供下一步操作。', '无数据'],
  ],
  反馈: [
    [
      'Dialog',
      '对话框',
      '在当前页面上完成短任务，长内容在页头和页脚之间滚动。',
      '模态框 弹窗 modal',
    ],
    [
      'ConfirmDialog',
      '确认对话框',
      '执行重要操作前再次询问。loading 期间锁定关闭和取消操作。',
      '二次确认 删除',
    ],
    ['Drawer', '抽屉', '从侧边打开详情或编辑区，不离开当前页面。', '侧栏'],
    ['Popover', '气泡卡片', '在触发器附近展示可以交互的内容。', '浮层'],
    ['DropdownPopup', '定位浮层', '为自定义下拉控件提供锚点定位和外部点击关闭。'],
    ['Tooltip', '文字提示', '鼠标悬停或键盘聚焦时展示简短说明。', '气泡'],
    ['NoticeBanner', '通知条', '在相关内容附近持续展示信息。', '公告 提示'],
    ['Progress', '进度条', '反馈当前进度，进度未知时省略 value。'],
    ['Spinner', '加载指示器', '提示短时间等待，可提供读屏标签。', 'loading'],
    ['Skeleton', '骨架屏', '加载时为即将出现的内容保留空间。'],
  ],
  高级列表: [
    [
      'VirtualList',
      '虚拟列表',
      '只渲染可视区域及其附近的行。使用稳定的键测量不同行高。',
      '长列表 滚动',
    ],
    [
      'InfiniteScroll',
      '无限滚动',
      '接近列表末尾时按批次加载。异步请求期间设置 loading。',
      '分页 加载更多',
    ],
    ['ReorderList', '拖拽排序', '通过拖动或上下移动按钮更新数组顺序。', '拖动'],
  ],
  'Hooks 与工具': [
    [
      'useTheme',
      '主题设置',
      '读取主题偏好并同步根元素。每个应用只需在顶层调用一次。',
      '明暗 外观',
      ['ThemeToggle'],
    ],
    [
      'useToast',
      '消息提示',
      '在 ToastProvider 内调用，短暂提示操作结果。',
      '通知 轻提示',
      ['ToastProvider'],
    ],
    [
      'useConfirm',
      '异步确认',
      '在 ConfirmProvider 内等待布尔结果。取消或替换询问时返回 false。',
      '弹窗',
      ['ConfirmProvider'],
    ],
    ['useClipboard', '剪贴板', '调用 copy 写入文本，检查返回值并反馈复制结果。', '复制'],
    ['cn', '类名拼接', '跳过空值和 false，按顺序合并 CSS 类名。', 'className'],
  ],
};
export const guides = [
  ['start', '快速开始', '安装 接入 介绍'],
  ['theme', '主题定制', '颜色 设计规范 tokens 字体 间距'],
  ['motion', '动效规范', '动效 动画 motion 过渡 时长 缓动 减少动态效果'],
  ['changes', '更新日志', '版本 changelog'],
  ['faq', '常见问题', 'FAQ'],
].map(([id, label, keywords]) => ({ path: 'guide/' + id, label, keywords }));
// The search index only needs the first line of each example.
const titles = import.meta.glob<string>('./examples/*/*.tsx', {
  eager: true,
  query: '?air-title',
  import: 'default',
});
const loaders = import.meta.glob<{ default: ComponentType; source: string }>('./examples/*/*.tsx', {
  query: '?air-example',
});
export const categories = Object.keys(groups);
export const components = Object.entries(groups).flatMap(([group, entries]) =>
  entries.map(([name, label, desc, keywords = '', parts = []]) => {
    const slug = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
    const examples = Object.keys(titles)
      .filter((p) => p.startsWith('./examples/' + slug + '/'))
      .map((file) => {
        const id = file.split('/').pop()!.slice(0, -4);
        return {
          id,
          title: titles[file],
          load: loaders[file],
        };
      })
      .sort((a, b) => order(a.id) - order(b.id));
    return {
      name,
      slug,
      path: 'components/' + slug,
      label,
      desc,
      group,
      keywords,
      parts,
      examples,
    };
  }),
);
function order(id: string) {
  const n = ['basic', 'search', 'long-list', 'disabled', 'dialog'].indexOf(id);
  return n === -1 ? 10 : n;
}
export type Doc = (typeof components)[number];
