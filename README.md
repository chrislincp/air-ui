# Air UI

React 19 + TypeScript 组件库。运行时由应用提供 React、React DOM 与 lucide-react。

[组件文档](https://chrislincp.github.io/air-ui/) · [组件总览](https://chrislincp.github.io/air-ui/#/components) · [Select 示例](https://chrislincp.github.io/air-ui/#/components/select/long-list)

## 安装

在已安装 React 19 和 React DOM 19 的项目中运行以下命令。

```sh
npm install @chrislincp/air-ui lucide-react
```

要固定版本，使用 `npm install --save-exact @chrislincp/air-ui@1.2.0` 并提交项目的锁文件。也可以使用 `github:chrislincp/air-ui#提交SHA` 安装指定提交。

## 日期范围选择

`DateRangePicker` 使用 `{ start, end }` 表示含首尾的自然日范围，日期为 `YYYY-MM-DD`，由调用方定义时区、快捷项和业务限制。可传 `null` 表示未选择。点两次同一天选中单日，倒序选择自动调整顺序。点击「应用」才触发 `onChange`，取消、Esc 和点外关闭均保留之前的值。[查看示例](demo/examples/date-range-picker/basic.tsx)

## 按钮紧凑模式

给 `<html>` 加上 `data-air-density="compact"` 即可全局启用，挂到 body 的弹层也会生效。只想调整工具栏时，可以把属性加在工具栏容器上。子区域使用 `data-air-density="default"` 恢复常规尺寸。局部设置只影响该容器的 DOM 后代。

| 按钮尺寸 | xs | sm | md（默认） | lg |
| --- | --- | --- | --- | --- |
| 常规高度 | 24px | 30px | 36px | 42px |
| 紧凑高度 | 24px | 26px | 32px | 36px |

`Button`、`LinkButton` 和 `IconButton` 共享这套尺寸。纯图标按钮保持正方形。输入框、分类切换和表格保留各自的尺寸设置。[查看示例](https://chrislincp.github.io/air-ui/#/components/button/compact)

密集区域可以单独为 `Sidebar`、`Checkbox`、`Radio`、`RadioGroup`、`Tabs` 和 `ReorderList` 设置 `size="sm"`。这些控件的大小不跟随按钮密度。侧栏内的导航会跟随侧栏尺寸。

- `Tabs variant="segmented"` 使用分段外观，保留页签的方向键操作。
- `MultiSelect hintPosition="below"` 将长说明放到选项名称下方。
- `Button` 和 `IconButton` 的 `variant="danger-ghost"` 适合反复出现的移除入口，悬停与键盘聚焦时突出危险色。最终确认可用 `danger`。

## 开发和验证

```sh
npm ci
npm run dev
npm run typecheck
npm run build
npx playwright install chromium --only-shell
npm test
```

示例站默认在 <http://localhost:5176>，按 Ctrl / ⌘ + K 搜索示例。「组合交互与应用布局」可试用数字编辑、文件选择、拖动排序、长列表和嵌套弹窗。已有 Chromium 可用环境变量 `AIR_CHROMIUM` 指定可执行文件。

## 应用接入

```tsx
import '@chrislincp/air-ui/styles.css';
import { Button, ConfirmProvider, ToastProvider, useConfirm } from '@chrislincp/air-ui';

function DeleteAction({ onDelete }: { onDelete: () => void }) {
  const confirm = useConfirm();
  return (
    <Button variant="danger-soft" onClick={async () => {
      if (await confirm({ title: '删除这条记录？', message: '此操作无法撤销。', danger: true })) {
        onDelete();
      }
    }}>
      删除
    </Button>
  );
}

export function Example({ onDelete }: { onDelete: () => void }) {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <DeleteAction onDelete={onDelete} />
      </ConfirmProvider>
    </ToastProvider>
  );
}
```

| 入口 | 适用范围 |
| --- | --- |
| `styles.css` | 默认入口，包含令牌与组件样式 |
| `tokens.css` | 只用颜色、间距等 CSS 变量时引入 |
| `reset.css` | 可选的全局排版、盒模型与原生控件重置 |
| `compat.css` | 可选的旧变量映射，包括 `--surface`、`--border`、 `--panel`、`--line`。与应用样式的先后顺序会影响覆盖关系 |

已有主题管理器的应用可沿用根节点的 `data-theme`。使用 `useTheme` 时传入原有 `storageKey` 和默认模式。应用可通过 `themeColor` 同步已有的 theme-color 标签。

## 组件目录

完整类型见 [公共导出](src/index.ts)，可运行示例见 [基础组件](demo/App.tsx) 、[单组件示例](demo/examples) 和 [组合交互](demo/Examples.tsx)。

| 分类 | 导出 |
| --- | --- |
| 操作 | Icon、Button、IconButton、LinkButton、ButtonGroup、ToggleGroup、CopyButton、Kbd |
| 表单 | Field、Input、Textarea、SearchInput、InputNumber、Slider、Switch、Checkbox、Radio、RadioGroup |
| 选择 | DateRangePicker、Select、MultiSelect、AutoComplete、DropdownPopup |
| 展示 | Card、StatCard、Badge、Tag、Timeline、HighlightText、Descriptions、Table、Image、ImagePreview、FilePicker |
| 导航与布局 | Tabs、SegmentedControl、AppShell、Sidebar、SidebarHeader、SidebarFooter、NavGroup、NavItem、Main、PageHeader、PageContent、Space、Stack、Toolbar、Section、Divider |
| 弹层 | Dialog、ConfirmDialog、ConfirmProvider、CommandPalette、Popover、Tooltip、DropdownMenu、Drawer |
| 反馈 | ToastProvider、NoticeBanner、EmptyState、Accordion、Collapse、Progress、Spinner、Skeleton、Steps、ThemeToggle |
| 列表 | ReorderList、InfiniteScroll、VirtualList |
| 工具 | useTheme、useConfirm、useToast、useClipboard、cn |

- `AutoComplete` 默认可自由输入。打开 `selectionOnly` 后，未确认的搜索文字不会成为选中值。单选框用 `filterOption` 定制词条检索。多选的 `max` 限制选择数量，`maxVisible` 限制渲染数量，`selectedFirst` 在打开时固定已选顺序。
- `Select` 和 `MultiSelect` 共享 `size`、`loading`、`invalid`、`searchable` 和 `filterOption`。单选通过 `onClear` 清空。多选可用 `clearable`、`removable` 和 `maxTagCount` 控制批量清空、逐项移除与折叠。
- `Checkbox` 和 `Switch` 用 `checked` 受控或 `defaultChecked` 初始化，支持原生表单属性和 input 引用。Switch 现在渲染为带 switch 角色的复选框。
- `Tabs` 支持单项 `disabled`、`content` 和 `closable`。在 `onClose` 里移除数据。`Dialog` 和 `Drawer` 默认保留内容，传入 `keepMounted={false}` 可在关闭时卸载。
- `Table` 保留原生表格写法，也可传入 `rows`、`rowKey` 和 `columns`。列提供 `compare` 即可排序，`onSelectionChange` 开启选行。可用 `sort` 和 `selectedKeys` 受控。
- `useToast().push(input)` 返回消息 ID。用 `update(id, patch)` 更新或 `dismiss(id)` 关闭。加载中默认常驻，显式 `durationMs` 优先。
- `<Icon name="Download" size={16} />` 渲染内置图标，默认作为装饰。单独表达含义时传入 `label`。`Home`、`Loader2`、`TriangleAlert`、`Unlock` 也可直接作为名称或搜索词。`iconList` 只列出每种图标的标准名称，使用 `isIconName(value)` 校验动态名称。[浏览和搜索图标](https://chrislincp.github.io/air-ui/#/components/icon)
- `Button` 默认触发操作，纯图标按钮使用 `iconOnly` 并提供 `aria-label`，链接使用 `href`。原有的 `IconButton` 和 `LinkButton` 仍可用。复制反馈和操作分组分别使用 `CopyButton` 和 `ButtonGroup`。
- `Tag` 默认只展示内容。传入 `onSelect` 可配合 `selected` 控制选中状态，传入 `onRemove` 才显示移除按钮。
- `InputNumber` 允许临时空值和未输入完整的数字，离焦或回车时处理上下限及精度。用 `allowEmpty` 允许提交 null。搜索框可设 `shortcut="/"`，输入其他字段时不会抢焦点。
- `Dialog`、`ConfirmDialog` 和 `Drawer` 打开时自动锁定页面滚动。按 Esc 只处理最上层弹窗，最后一层关闭后恢复页面滚动。
- `ConfirmDialog` 在 loading 期间禁止取消。需要等待应用异步操作时使用受控弹窗。`useConfirm` 返回一个询问函数，浏览器后退、被下一次询问替换或卸载时返回 false。
- `FilePicker` 仅返回选中的 File，应用负责读取或上传。`ImagePreview` 的 index 从 0 开始。可用 `maxFiles` 和 `maxSize`（字节）限制数量与大小，拒收整批时 `onReject(files, reasons)` 返回不合格文件及原因。
- `ReorderList` 默认显示上移和下移按钮。传入 `showMoveButtons={false}` 后可拖动手柄，或聚焦手柄后按上下方向键排序。移除按钮仍由 `removable` 控制。
- `InfiniteScroll` 需要传入已加载数量 count，异步加载时同步 loading。支持指定滚动容器与手动加载。`VirtualList` 用稳定的 itemKey 测量行高，scrollToIndex 从 0 开始。两者可分别采用。
- 命令面板可用 `getResults` 提供动态结果。业务保留跳转、词条别名和用户数据权限判断。

## 维护文档

- 在 [目录](demo/catalog.ts) 注册分类、中文名称、英文导出、关联组件和检索词。示例放入 `demo/examples/<组件短名>/<示例名>.tsx`，第一行注释是标题，默认导出可运行的 React 组件。运行与复制使用同一源码。
- [文档构建配置](vite.config.ts) 在首屏只为搜索提取示例标题。打开组件页时再加载该页的运行示例和源码。指南中直接使用的示例可以单独导入，避免把其他示例带入首屏。
- [API 生成器](scripts/docs-api.mjs) 在 Vite 构建时读取 TypeScript 签名与参数解构默认值。参数说明在 [Api.tsx](demo/Api.tsx) 中维护。原生属性仅列常用项。
- 组件路径采用 `#/components/select`，可追加 `/long-list` 或 `/api` 直达示例和参数表。主题与外观保存在当前浏览器。
- 修改组件后执行 `npm run build` 并同步提交 `dist/`，以便 Git 安装直接使用。需要本地快照时，`npm run snapshot` 会打包 src、dist、许可证和精简清单，不上传任何文件。

## GitHub Pages

[Pages 工作流](.github/workflows/pages.yml) 使用 Node 24。推送 main 时运行类型检查、构建与 Chromium 测试，通过后部署 `dist-demo/`。Pull Request 只检查，不部署。也可在 Actions 中手动运行 main 的工作流。首次部署在 Settings → Pages 中选择 GitHub Actions。

```sh
npm run build:demo -- --base=/air-ui/
npm run preview -- --base=/air-ui/
```

## 许可证

[MIT](LICENSE) © chrislincp · [文档站第三方声明](public/THIRD_PARTY_NOTICES.txt)

## 发布到 npm

1. 更新 `package.json` 和锁文件的版本，运行 `npm run build`、`npm test`，把源码和 dist 一起提交到 main。
2. 在 [Publish Air UI](https://github.com/chrislincp/air-ui/actions/workflows/publish.yml) 选择 main，填写完整版本号。默认仅验证和打包。正式发布需勾选发布选项。
3. 工作流只接受与包内一致的稳定版号，类型检查、构建和浏览器测试通过后，将同一份压缩包发布为 latest。普通推送和 PR 不会发布 npm 包。

发布任务使用 GitHub 的 `npm` 环境，仅允许 main 分支部署。npm Trusted Publisher 绑定 `chrislincp/air-ui`、`publish.yml` 和环境 `npm`，允许直接执行 `npm publish`。构建任务没有 OIDC 写权限。无需在仓库或个人电脑保存发布令牌。
