import { useRef, useState } from 'react';
import {
  AppShell,
  Main,
  Sidebar,
  SidebarHeader,
  SidebarFooter,
  NavGroup,
  NavItem,
  PageContent,
  PageHeader,
  Section,
  Stack,
  Space,
  Divider,
  Toolbar,
  Button,
  ButtonGroup,
  LinkButton,
  Card,
  Field,
  AutoComplete,
  SearchInput,
  InputNumber,
  Slider,
  RadioGroup,
  ToggleGroup,
  Tag,
  Descriptions,
  Table,
  Progress,
  Spinner,
  Kbd,
  Skeleton,
  Steps,
  Collapse,
  Tooltip,
  DropdownMenu,
  Popover,
  Drawer,
  FilePicker,
  CopyButton,
  Image,
  ImagePreview,
  ReorderList,
  VirtualList,
  InfiniteScroll,
  MultiSelect,
  Checkbox,
  ConfirmDialog,
  useConfirm,
  useToast,
} from '@chrislincp/air-ui';

const options = ['上海', '北京', '杭州', '南京'].map((label) => ({ value: label, label }));
const rows = Array.from({ length: 1000 }, (_, i) => i + 1);
const images = ['#0071e3', '#b25000'].map(
  (color) =>
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200"><rect width="360" height="200" fill="${color}"/><circle cx="180" cy="100" r="64" fill="white" opacity=".18"/><text x="180" y="116" text-anchor="middle" fill="white" font-size="50" font-family="system-ui">Air</text></svg>`,
    ),
);

export function Examples() {
  const [city, setCity] = useState('杭州');
  const [amount, setAmount] = useState(24);
  const [colors, setColors] = useState(['蓝']);
  const [mode, setMode] = useState('本地');
  const [query, setQuery] = useState('');
  const [popup, setPopup] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(-1);
  const [file, setFile] = useState('');
  const [order, setOrder] = useState(['概览', '说明', '附件']);
  const [count, setCount] = useState(6);
  const [index, setIndex] = useState(0);
  const [page, setPage] = useState('资料');
  const [locked, setLocked] = useState(true);
  const [values, setValues] = useState(['杭州']);
  const trigger = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const ask = useConfirm();
  const toast = useToast();
  const reset = async () => {
    if (await ask({ title: '恢复默认顺序？', message: '将重新显示所有栏目。' }))
      setOrder(['概览', '说明', '附件']);
  };
  return (
    <>
      <div className="demo-section-head">
        <h1>组合交互与应用布局</h1>
        <p>选择城市、调整数量，或打开预览检查嵌套浮层。</p>
      </div>
      <h2 id="form">候选与数值</h2>
      <Card description="AutoComplete · InputNumber · Slider · RadioGroup · ToggleGroup">
        <Stack>
          <div className="demo-grid-2">
            <Field label="城市">
              <AutoComplete
                aria-label="城市"
                value={city}
                options={options}
                selectionOnly
                onChange={setCity}
              />
            </Field>
            <Field label="数量（10 – 200）">
              <InputNumber
                aria-label="数量"
                min={10}
                max={200}
                precision={0}
                value={amount}
                onChange={(n) => setAmount(n ?? 10)}
              />
            </Field>
          </div>
          <Slider
            aria-label="调整数量"
            min={10}
            max={200}
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
          />
          <Space>
            <RadioGroup
              label="来源"
              card
              options={['本地', '远程'].map((value) => ({ label: value, value }))}
              value={mode}
              onChange={setMode}
            />
            <ToggleGroup
              multiple
              values={colors}
              label="颜色"
              options={['蓝', '紫', '绿'].map((value) => ({ label: value, value }))}
              onChange={setColors}
            />
            {colors.map((color) => (
              <Tag
                key={color}
                selected
                onRemove={() => setColors(colors.filter((c) => c !== color))}
              >
                {color}
              </Tag>
            ))}
          </Space>
          <Checkbox checked={locked} label="锁定选择" onChange={setLocked} />
          <MultiSelect
            label="城市多选"
            values={values}
            options={options}
            disabled={locked}
            onChange={setValues}
            selectedFirst
            maxVisible={3}
          />
        </Stack>
      </Card>
      <h2 id="actions">操作与反馈</h2>
      <Card description="Popover · Tooltip · Drawer · DropdownMenu · CopyButton">
        <Stack>
          <Toolbar>
            <Tooltip content="显示当前条件">
              <Button ref={trigger} onClick={() => setPopup(!popup)}>
                查看条件
              </Button>
            </Tooltip>
            <Popover open={popup} anchor={trigger} label="条件" onDismiss={() => setPopup(false)}>
              <Stack>
                <Descriptions
                  items={[
                    { label: '城市', value: city },
                    { label: '数量', value: amount },
                  ]}
                />
                <Button onClick={() => setPopup(false)}>收起</Button>
              </Stack>
            </Popover>
            <Button onClick={() => setDrawer(true)}>侧栏</Button>
            <DropdownMenu
              label="操作"
              items={[
                {
                  id: 'copy',
                  label: '查看数量',
                  group: '预览',
                  onSelect: () => toast.push({ title: String(amount) }),
                },
                { id: 'reset', label: '重置数量', danger: true, onSelect: () => setAmount(24) },
              ]}
            >
              更多操作
            </DropdownMenu>
            <CopyButton text={city}>复制城市</CopyButton>
            <Button onClick={() => setBusy(true)}>锁定确认框</Button>
            <LinkButton href="https://react.dev/" target="_blank" rel="noreferrer">
              React
            </LinkButton>
          </Toolbar>
          <Steps current={1} items={['选择', '处理', '完成']} />
          <Progress label={'已完成 ' + amount + ' / 200'} max={200} value={amount} />
          <Space>
            <Spinner /> 等待响应 <Kbd>Esc</Kbd>
          </Space>
          <Skeleton style={{ width: '65%' }} />
        </Stack>
      </Card>
      <Drawer open={drawer} title="选择城市" onClose={() => setDrawer(false)}>
        <AutoComplete
          aria-label="侧栏城市"
          value={city}
          onChange={setCity}
          options={options}
          selectionOnly
        />
      </Drawer>
      <ConfirmDialog
        title="处理中"
        loading={busy}
        open={busy}
        onConfirm={() => setBusy(false)}
        onCancel={() => setBusy(false)}
        message={<Button onClick={() => setBusy(false)}>模拟完成</Button>}
      />
      <h2 id="files">文件与图片</h2>
      <Card description="FilePicker · Image · ImagePreview">
        <Stack>
          <FilePicker drop accept="image/*" onFiles={(files) => setFile(files[0].name)}>
            选择或拖入图片
          </FilePicker>
          {file && <span role="status">{file}</span>}
          <Space>
            {images.map((src, i) => (
              <button className="demo-photo" key={src} onClick={() => setPreview(i)}>
                <Image width={140} alt={'示例 ' + (i + 1)} src={src} />
              </button>
            ))}
          </Space>
          <ImagePreview
            images={images}
            index={preview}
            onChange={setPreview}
            onClose={() => setPreview(-1)}
          />
        </Stack>
      </Card>
      <h2 id="layout">应用布局</h2>
      <Card description="AppShell · Sidebar · NavGroup · PageHeader · Table">
        <AppShell style={{ minHeight: 280 }}>
          <Sidebar>
            <SidebarHeader>工作台</SidebarHeader>
            <NavGroup label="内容">
              {['资料', '设置'].map((name) => (
                <NavItem key={name} active={page === name} onClick={() => setPage(name)}>
                  {name}
                </NavItem>
              ))}
            </NavGroup>
            <SidebarFooter>Air UI</SidebarFooter>
          </Sidebar>
          <Main>
            <PageHeader>
              <strong>{page}</strong>
              <Tag>{mode}</Tag>
            </PageHeader>
            <PageContent>
              {page === '资料' ? (
                <Section heading="城市列表">
                  <SearchInput
                    aria-label="过滤城市"
                    shortcut="/"
                    placeholder="过滤城市"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onClear={() => setQuery('')}
                  />
                  <Table compact sticky>
                    <thead>
                      <tr>
                        <th>名称</th>
                        <th>状态</th>
                      </tr>
                    </thead>
                    <tbody>
                      {options
                        .filter((o) => o.label.includes(query))
                        .map((o) => (
                          <tr key={o.value}>
                            <td>{o.label}</td>
                            <td>{o.value === city ? '已选' : '—'}</td>
                          </tr>
                        ))}
                    </tbody>
                  </Table>
                </Section>
              ) : (
                <Descriptions
                  items={[
                    { label: '来源', value: mode },
                    { label: '城市', value: city },
                  ]}
                />
              )}
            </PageContent>
          </Main>
        </AppShell>
      </Card>
      <h2 id="lists">列表与排序</h2>
      <Card description="ReorderList · VirtualList · InfiniteScroll">
        <Stack>
          <Section
            heading="栏目顺序"
            actions={
              <Button size="sm" onClick={reset}>
                恢复默认
              </Button>
            }
          >
            <ReorderList
              label="栏目"
              items={order}
              itemKey={(v) => v}
              renderItem={(v) => v}
              onChange={setOrder}
              removable
            />
          </Section>
          <Divider>1,000 条动态行高数据</Divider>
          <ButtonGroup>
            <Button size="sm" onClick={() => setIndex(0)}>
              第一项
            </Button>
            <Button size="sm" onClick={() => setIndex(499)}>
              第 500 项
            </Button>
          </ButtonGroup>
          <VirtualList
            items={rows}
            label="虚拟列表"
            itemKey={(v) => v}
            height={165}
            scrollToIndex={index}
            renderItem={(v) => <div style={{ padding: v % 2 ? 8 : 14 }}>记录 {v}</div>}
          />
          <Collapse title="分批加载">
            <div ref={root} style={{ height: 180, overflow: 'auto' }}>
              <InfiniteScroll
                root={root}
                count={count}
                hasMore={count < rows.length}
                onLoadMore={() => setCount((c) => Math.min(rows.length, c + 10))}
              >
                {rows.slice(0, count).map((row) => (
                  <p key={row}>批次记录 {row}</p>
                ))}
              </InfiniteScroll>
            </div>
          </Collapse>
        </Stack>
      </Card>
    </>
  );
}
