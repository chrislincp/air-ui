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
  loading: '等待操作完成',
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
  onClear: '请求清空输入',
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
  onRemove: '请求移除',
  removeLabel: '移除按钮名称',
  columns: '列数',
  defaultOpen: '首次展开',
  current: '当前步骤索引',
  text: '复制内容',
  onResult: '复制完成后返回结果',
  onFiles: '接收文件',
  accept: '允许的文件类型',
  drop: '支持拖放',
  onReject: '接收被拒绝的文件',
  fallback: '失败时的替代内容',
  images: '图片地址列表',
  index: '当前图片索引',
  href: '目标地址',
  active: '是否为当前项',
  heading: '区块标题',
  actions: '操作区',
  itemKey: '稳定的行标识',
  renderItem: '渲染每一项',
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
};
export const Api = ({ names }: { names: string[] }) => (
  <>
    <h2 id="api">API</h2>
    <p>
      从 TypeScript 定义生成，<b className="required">*</b> 表示必填。原生属性只列出常用项。
    </p>
    {[...names, types[names[0]]].filter(Boolean).map((name) => {
      const { props, signature } = api[name];
      return (
        <section key={name}>
          <h3>{name}</h3>
          {signature && (
            <pre className="signature">
              {name}
              {signature}
            </pre>
          )}
          {name === 'useToast' && (
            <p>返回 push(input) 与 dismiss(id)，通过 push 传入 ToastInput。</p>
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
                      <td>{notes[p.name]}</td>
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
