import { useLayoutEffect, useState } from 'react';
import { Expand, PanelLeft, PanelRight } from 'lucide-react';
import {
  Accordion,
  Button,
  Checkbox,
  Dialog,
  Drawer,
  Image,
  ImagePreview,
  NavGroup,
  NavItem,
  RadioGroup,
  SegmentedControl,
  Space,
  Stack,
  Tabs,
  Tag,
  useToast,
} from '../src';
import { Code } from './Docs';
import ThemeControls from './examples/use-theme/basic';
import Reorder from './examples/reorder-list/basic';
import Cities from './examples/multi-select/basic';
import ProgressExample from './examples/progress/basic';
import SkeletonExample from './examples/skeleton/basic';

const scenes = [
  ['晨雾', '#91c7dc', '#ffefd2', '#fefad6', '#90bcc2', '#54889a', '#244c61'],
  ['落日', '#f2a68d', '#ffdf95', '#fff5ca', '#da8b70', '#ab5b60', '#502c47'],
  ['月夜', '#202355', '#ac99d9', '#fffde6', '#7768a0', '#464376', '#161e43'],
];
const images = scenes.map(
  ([, sky, glow, sun, far, middle, near], i) =>
    'data:image/svg+xml,' +
    encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="480" viewBox="0 0 960 480">
  <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".65" stop-color="${glow}"/><stop offset="1" stop-color="${far}"/></linearGradient></defs>
  <path fill="url(#sky)" d="M0 0H960V480H0Z"/>
  <circle cx="${[685, 478, 345][i]}" cy="${[152, 227, 114][i]}" r="${[56, 82, 44][i]}" fill="${sun}"/>
  <path fill="${far}" d="M0 150L95 190 165 140 257 204 315 190 460 269 679 217 710 237 960 117V315H0Z"/>
  <path fill="${middle}" d="M0 184L200 218 390 299 535 322H0ZM960 175L787 258 617 318H960Z"/>
  <path fill="${near}" d="M0 288Q175 305 263 357T602 480H0ZM960 314Q860 333 823 374T530 480H960Z"/>
  <path stroke="${sun}" stroke-width="5" stroke-linecap="round" opacity=".65" d="M473 348h96m-152 22h98m-66 36h30m64-19h23"/>
  </svg>`),
);
const options = scenes.map(([label], value) => ({ label, value }));
const tabs = options.map(({ label, value }) => ({ label, value: String(value) }));
const durations = [
  ['fast', '120', '下拉浮层、勾选、标签增删'],
  ['base', '180', '弹窗进入、选中标记、内容切换、排序'],
  ['slow', '220', '抽屉进入'],
  ['exit', '140', '弹窗和通知退出'],
  ['drawer-exit', '160', '抽屉退出'],
];

function Speed() {
  const [speed, setSpeed] = useState('normal');
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useLayoutEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const previous = root.getAttribute('data-air-motion');
    if (speed === 'normal') root.removeAttribute('data-air-motion');
    else root.dataset.airMotion = speed;
    return () => {
      if (previous === null) root.removeAttribute('data-air-motion');
      else root.setAttribute('data-air-motion', previous);
    };
  }, [speed]);
  return (
    <div className="motion-speed">
      <strong>预览速度</strong>
      <SegmentedControl
        ariaLabel="预览速度"
        value={reduced ? 'off' : speed}
        onChange={setSpeed}
        options={[
          { label: '正常', value: 'normal', disabled: reduced },
          { label: '0.25×', value: 'slow', disabled: reduced },
          { label: '关闭', value: 'off' },
        ]}
      />
      <small>{reduced ? '已跟随系统减少动态效果' : '离开本页后恢复默认速度'}</small>
    </div>
  );
}
function Gallery() {
  const [active, setActive] = useState(0);
  const [index, setIndex] = useState(-1);
  const [panel, setPanel] = useState<'dialog' | 'left' | 'right'>();
  const close = () => setPanel(undefined);
  return (
    <div className="motion-gallery">
      <Tabs
        ariaLabel="风景时段"
        value={String(active)}
        onChange={(value) => setActive(Number(value))}
        items={tabs}
      />
      <div className="motion-shots">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={'预览' + scenes[i][0]}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setIndex(i);
            }}
          >
            <Image src={src} alt={scenes[i][0]} />
            <Expand size={16} />
          </button>
        ))}
      </div>
      <Space>
        <Button variant="primary" onClick={() => setPanel('dialog')}>
          打开弹窗
        </Button>
        <Button onClick={() => setPanel('left')}>
          <PanelLeft size={15} />
          左侧抽屉
        </Button>
        <Button onClick={() => setPanel('right')}>
          <PanelRight size={15} />
          右侧抽屉
        </Button>
      </Space>
      <Dialog
        open={panel === 'dialog'}
        onClose={close}
        title={scenes[active][0]}
        size="sm"
        footer={
          <Button variant="primary" onClick={close}>
            完成
          </Button>
        }
      >
        <Image className="motion-photo" src={images[active]} alt={scenes[active][0]} />
      </Dialog>
      {(['left', 'right'] as const).map((side) => (
        <Drawer key={side} side={side} open={panel === side} onClose={close} title="风景相册">
          <Stack>
            <Image className="motion-photo" src={images[active]} alt={scenes[active][0]} />
            <NavGroup label="时段">
              {options.map(({ label, value }) => (
                <NavItem key={value} active={value === active} onClick={() => setActive(value)}>
                  {label}
                </NavItem>
              ))}
            </NavGroup>
          </Stack>
        </Drawer>
      ))}
      <ImagePreview
        images={images}
        index={index}
        onChange={(i) => {
          setIndex(i);
          setActive(i);
        }}
        onClose={() => setIndex(-1)}
        alt="风景相册"
      />
    </div>
  );
}
function FeedbackExamples() {
  const toast = useToast();
  const [tag, setTag] = useState(true);
  const [checked, setChecked] = useState(false);
  const [size, setSize] = useState('原图');
  return (
    <div className="motion-examples">
      <Stack>
        <Cities />
        <Space>
          <Checkbox checked={checked} onChange={setChecked} label="保留位置" />
          <RadioGroup
            label="图片尺寸"
            options={['原图', '缩略图'].map((value) => ({ value, label: value }))}
            value={size}
            onChange={setSize}
          />
        </Space>
        <Space>
          <Button onClick={() => toast.push({ title: '相册已更新', tone: 'success' })}>
            发送通知
          </Button>
          {tag ? (
            <Tag onRemove={() => setTag(false)}>风景</Tag>
          ) : (
            <Button onClick={() => setTag(true)}>添加标签</Button>
          )}
        </Space>
      </Stack>
      <Reorder />
    </div>
  );
}

export default function MotionGuide() {
  return (
    <>
      <h1>动效规范</h1>
      <p className="intro">
        用方向提示内容从哪里来，用滑动标记跟踪选择。先放慢速度观察过程，再切回正常速度感受操作节奏。
      </p>
      <Speed />
      <h2 id="preview">弹层与切换</h2>
      <p>
        切换时段观察下划线，点击图片进入预览，用方向键翻页。打开抽屉后可以切换侧栏选项，按 Esc
        收起。
      </p>
      <Gallery />
      <p>
        弹窗从 96%
        放大，遮罩同步淡入。抽屉沿原路收回。预览翻页时保留上一张图，下一张加载完成后沿翻页方向移动
        16 px 并交叉淡化。
      </p>
      <h2 id="feedback">选择与反馈</h2>
      <p>下拉面板从靠近触发器的一侧移动 4 px。连续发送通知或调整栏目顺序，观察其他项如何让位。</p>
      <FeedbackExamples />
      <Accordion
        items={[
          {
            id: 'fold',
            title: '展开查看折叠面板的动效',
            content:
              '内容高度决定展开距离。收起时立即停止接收键盘焦点，动画结束后再隐藏或卸载内容。',
          },
        ]}
      />
      <h2 id="loading">加载与外观</h2>
      <p>进度条平滑跟随实际数值。骨架屏在数据就绪后让内容淡入。切换外观会同步更新整站主题。</p>
      <div className="motion-examples">
        <ProgressExample />
        <SkeletonExample />
      </div>
      <ThemeControls />
      <h2 id="timing">时长与曲线</h2>
      <p>
        进入与移动使用 <code>--air-ease</code>，开始快、结束缓。离开使用 <code>--air-ease-out</code>
        ，逐渐加速离开视野。
      </p>
      <div className="motion-table">
        <table>
          <thead>
            <tr>
              <th>CSS 变量</th>
              <th>默认时长</th>
              <th>适用场景</th>
            </tr>
          </thead>
          <tbody>
            {durations.map(([name, ms, usage]) => (
              <tr key={name}>
                <td>
                  <code>--air-duration-{name}</code>
                </td>
                <td>{ms} ms</td>
                <td>{usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 id="accessibility">关闭动效与接入</h2>
      <p>
        组件遵循系统的 <code>prefers-reduced-motion</code>{' '}
        偏好。应用也可以在根元素上关闭动效，移除属性即可恢复跟随系统。
      </p>
      <Code plain text={'<html data-air-motion="off">'} />
      <p>
        弹窗和抽屉通过 <code>open</code> 切换。需要重置内容时传入{' '}
        <code>keepMounted={'{false}'}</code>
        ，组件会在退场结束后卸载内容。父组件直接移除整个弹窗会跳过退场。
      </p>
      <p>
        键盘焦点、输入校验和数据更新立即生效。表格行和虚拟列表滚动时保持稳定，不为每一行重复播放入场动画。
      </p>
    </>
  );
}
