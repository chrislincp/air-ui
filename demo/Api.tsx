import api from 'virtual:air-api';

const notes: Record<string, string> = {
  storageKey: '主题偏好的存储键',
  accentStorageKey: '强调色的存储键',
  defaultMode: '初始外观模式',
  themeColor: '浅色与深色的浏览器主题色',
  defaultAccent: '初始强调色',
  ref: '元素引用',
  variant: '外观样式',
  size: '尺寸',
  loading: '显示加载状态并禁用操作',
  iconOnly: '仅显示图标，需提供 aria-label',
  'aria-label': '辅助技术读取的名称',
  target: '链接打开位置',
  rel: '链接与当前页面的关系',
  leftIcon: '左侧图标',
  rightIcon: '右侧图标',
  disabled: '禁用交互',
  name: '表单名称',
  type: '原生控件类型',
  value: '当前值',
  className: '附加类名',
  id: '唯一标识',
  style: '行内样式',
  children: '内容',
  onChange: '值发生变化时调用',
  onLoad: '加载完成',
  onError: '加载失败',
  onClick: '点击时调用',
  label: '标签或无障碍名称',
  tone: '语义颜色',
  dot: '显示状态点',
  title: '标题',
  description: '补充说明',
  extra: '附加内容',
  footer: '底部内容',
  noPadding: '移除内容内边距',
  hint: '提示文字',
  error: '错误提示',
  required: '显示必填标记',
  htmlFor: '关联控件 ID',
  invalid: '标记错误状态',
  onClear: '受控输入有值且可编辑时显示清空按钮',
  showPasswordToggle: '显示密码切换按钮',
  leftSlot: '前缀内容',
  rightSlot: '后缀内容',
  containerClassName: '外层类名',
  alt: '替代文本',
  checked: '是否选中',
  max: '上限',
  min: '下限',
  placeholder: '占位内容',
  readOnly: '只读',
  src: '资源地址',
  step: '步长',
  rows: '可见行数',
  indeterminate: '半选状态',
  form: '关联的表单 ID',
  defaultChecked: '非受控模式的初始选中状态',
  closable: '显示关闭按钮并支持 Delete 键',
  maxTagCount: '最多展示的已选标签数，其余显示为 +N',
  clearable: '显示清空全部按钮',
  rowKey: '返回每行的稳定标识',
  key: '列标识',
  render: '渲染当前行的单元格',
  compare: '提供比较函数后允许点击表头排序',
  selectedKeys: '受控选中行的标识',
  onSelectionChange: '提供后显示勾选框，回传当前数据内选中的行标识',
  sort: '受控排序，null 表示原始顺序',
  onSortChange: '排序状态变化时调用',
  direction: '升序或降序',
  maxSize: '单个文件大小上限，单位为字节',
  maxFiles: '单次选择数量上限，需开启 multiple',
  file: '拒收的文件',
  reason: '类型、大小或数量超限',

  options: '候选项',
  ariaLabel: '读屏名称',
  items: '列表数据',
  icon: '图标',
  badge: '角标',
  open: '是否展开',
  anchor: '定位参照元素',
  onDismiss: '请求关闭',
  activeId: '当前高亮项 ID',
  role: '无障碍角色',
  width: '宽度',
  maxHeight: '最大高度（px）',
  values: '当前选中值列表',
  searchPlaceholder: '搜索框占位文字',
  emptyText: '无匹配结果提示',
  maxVisible: '渲染的候选数上限',
  selectedFirst: '展开时将已选项置顶',
  renderTag: '自定义已选标签',
  searchable: '允许搜索',
  'aria-describedby': '说明元素 ID',
  filterOption: '返回 true 时保留候选',
  keywords: '附加搜索词',
  message: '确认内容',
  onConfirm: '确认操作',
  onCancel: '取消操作',
  details: '逐条展示的说明',
  confirmLabel: '确认文案',
  cancelLabel: '取消文案',
  danger: '标记危险操作',
  onClose: '请求关闭',
  header: '自定义顶部区域',
  dismissible: '允许用户主动关闭',
  initialFocus: '初始聚焦元素选择器',
  hideCloseButton: '隐藏关闭按钮',
  closeOnBackdrop: '点击遮罩关闭',
  commands: '命令列表',
  getResults: '根据输入生成结果',
  searchLabel: '搜索框读屏名称',
  action: '操作',
  group: '分组名称',
  position: '消息位置',
  durationMs: '持续毫秒数，0 表示常驻',
  openIds: '已展开的条目',
  onOpenChange: '展开状态变化',
  keepMounted: '收起后保留内容',
  defaultOpenIds: '初始展开项',
  multiple: '允许多项',
  mode: '当前外观',
  content: '内容',
  card: '使用卡片样式',
  shortcut: '聚焦快捷键',
  selectionOnly: '只提交候选项',
  precision: '小数位数',
  allowEmpty: '允许空值',
  controls: '显示增减按钮',
  onSelect: '选择时调用',
  side: '滑出方向',
  compact: '紧凑行距',
  sticky: '固定表头',
  selected: '是否选中',
  onRemove: '传入后显示移除按钮，点击时调用',
  removeLabel: '移除按钮名称',
  columns: '列数',
  defaultOpen: '首次展开',
  current: '当前步骤索引',
  text: '复制内容',
  onResult: '复制完成后返回结果',
  onFiles: '接收文件',
  accept: '允许的文件类型',
  drop: '支持拖放',
  onReject: '接收被拒绝的文件与逐项原因',
  fallback: '失败时的替代内容',
  images: '图片地址列表',
  index: '当前图片索引',
  href: '目标地址',
  active: '是否为当前项',
  heading: '区块标题',
  actions: '操作区',
  itemKey: '稳定的行标识',
  renderItem: '渲染每一项',
  showMoveButtons: '显示上移和下移按钮。隐藏时可聚焦手柄，用上下方向键排序',
  removable: '允许删除',
  height: '滚动区高度（px）',
  estimate: '估算行高（px）',
  overscan: '额外渲染行数',
  scrollToIndex: '目标行索引，从 0 开始',
  hasMore: '还有数据',
  onLoadMore: '请求下一批',
  count: '已加载数量',
  root: '滚动容器引用',
  rootMargin: '触发提前量',
};
const types: Record<string, string> = {
  Icon: 'IconInfo',
  Select: 'SelectOption',
  MultiSelect: 'SelectOption',
  AutoComplete: 'SelectOption',
  Tabs: 'TabItem',
  SegmentedControl: 'SegmentOption',
  CommandPalette: 'CommandItem',
  DropdownMenu: 'MenuItem',
  Accordion: 'AccordionItem',
  useConfirm: 'ConfirmOptions',
  useToast: 'ToastInput',
  Table: 'TableColumn',
  DateRangePicker: 'DateRange',
  Timeline: 'TimelineItem',
  FilePicker: 'FileRejection',
};
const specificNotes: Record<string, Record<string, string>> = {
  ThemeToggle: { systemLabel: '跟随系统选项的显示文字，默认为“系统”' },
  DateRangePicker: {
    value: '已应用的日期范围。传 null 显示空状态',
    onChange: '用户点应用时返回完整范围，起止日期已经排好顺序',
    min: '最早可选日期，含当天，格式为 YYYY-MM-DD',
    max: '最晚可选日期，含当天。需要限制未来日期时传入业务当天',
    today: '标记今天，默认使用本机日历日期，不限制选择范围',
    presets: '由应用提供快捷名称和起止日期，超出范围的选项自动禁用',
    label: '触发按钮和日历的无障碍名称，默认是日期范围',
  },
  DateRange: { start: '开始日，YYYY-MM-DD', end: '结束日，YYYY-MM-DD，包含当天' },
  Timeline: {
    items: '按显示顺序排列的事件，不进行自动分组或排序',
    style: '支持 --air-timeline-label-width 和 --air-timeline-gap 调整标签宽度与间距',
  },
  TimelineItem: {
    id: '稳定且唯一的事件标识',
    label: '可选的时间或版本号',
    marker: '装饰性节点，默认圆点。实际含义请写入内容',
    content: '本条内容，可放链接和操作',
  },
  HighlightText: {
    text: '原始文本',
    query: '单个字面关键词或词组列表，同一位置优先匹配长词，不解析正则表达式',
    className: '添加到每个匹配的 mark 元素',
  },
  IconInfo: { name: '图标名称', label: '中文名称', category: '分类', keywords: '搜索别名' },
  Icon: {
    name: '图标名称，见 iconList',
    label: '无障碍名称，省略时作为装饰图标',
    color: '颜色，默认跟随文字',
    size: '宽高，默认 24',
    strokeWidth: '线条粗细，默认 2',
  },
  Spinner: {
    label: '读屏提示，默认“加载中”。已有状态说明时传空字符串避免重复播报',
    size: '直径，单位 px，默认 16',
  },
  Skeleton: { loading: '默认显示骨架，设为 false 后淡入子内容', children: '加载完成后展示的内容' },
  Table: {
    loading: '显示加载指示器，数据模式下暂停排序和选择',
    columns: '列定义',
    rows: '数据行',
    emptyText: '没有数据时的内容',
  },
  Select: { onClear: '显示清空按钮，在回调中将 value 设为 undefined' },
  MultiSelect: { removable: '允许移除标签，关闭后仍可在列表中取消勾选', max: '可选数量上限' },
  ToastInput: { loading: '显示进度动画，默认常驻' },
  TabItem: { content: '对应内容面板，可放入自定义组件' },
  Tabs: { onClose: '请求关闭，回传对应标签的 value' },
};
export const Api = ({ names }: { names: string[] }) => (
  <>
    <h2 id="api">API</h2>
    <p>
      从 TypeScript 定义生成，<b className="required">*</b> 表示必填。原生属性只列出常用项。
    </p>
    {[...names, types[names[0]], ...(names[0] === 'Table' ? ['TableSort'] : [])]
      .filter(Boolean)
      .map((name) => {
        const { props, signature } = api[name];
        return (
          <section key={name}>
            <h3>{name}</h3>
            {name === 'iconList' && <p>全部内置图标的名称、中文关键词和分类，可直接用于图标选择器。</p>}
            {name === 'isIconName' && <p>检查外部配置是否为已收录的图标名。未收录时可以回退到 Download 等默认图标。</p>}
            {name === 'Button' && (
              <p>
                默认渲染 type="button" 的按钮。设置 href 后，ref
                和事件指向链接元素。禁用或加载时链接不可跳转。
              </p>
            )}
            {name === 'IconButton' && (
              <p>兼容写法。等同于使用 iconOnly、aria-label 和默认的 ghost 样式。</p>
            )}
            {name === 'LinkButton' && <p>兼容写法。新代码可直接使用 Button 并传入 href。</p>}
            {signature && (
              <pre className="signature">
                {name}
                {signature}
              </pre>
            )}
            {name === 'Table' && (
              <p>
                可以直接传入原生表格内容。数据模式需要同时传入 rows、columns 和
                rowKey。排序依次切换升序、降序和原始顺序。
              </p>
            )}
            {name === 'FilePicker' && (
              <p>
                一次选择中有文件不符合要求时，整批停止接收。onReject
                的第二个参数列出不合格文件及原因。
              </p>
            )}
            {name === 'useToast' && (
              <p>
                push(input) 返回消息 ID。用 update(id, patch) 更新，用 dismiss(id) 关闭。loading
                默认常驻，设为 false 后恢复自动关闭。传入 durationMs 会重置计时，0 表示常驻。
              </p>
            )}
            {name === 'useConfirm' && <p>返回接收 ConfirmOptions 的函数，确认后解析为 true。</p>}
            {props.length > 0 && (
              <div className="api">
                <table>
                  <thead>
                    <tr>
                      <th>属性</th>
                      <th>说明</th>
                      <th>类型</th>
                      <th>默认值</th>
                    </tr>
                  </thead>
                  <tbody>
                    {props.map((p) => (
                      <tr key={p.name}>
                        <td>
                          <code>{p.name}</code>
                          {p.required && <b className="required"> *</b>}
                        </td>
                        <td>{specificNotes[name]?.[p.name] ?? notes[p.name]}</td>
                        <td>
                          <code>{p.type}</code>
                        </td>
                        <td>
                          <code>{p.initial ?? '—'}</code>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}
  </>
);
