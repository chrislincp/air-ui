// 点击预览与切换
import { useState } from 'react';
import { Image, ImagePreview, Space } from '@chrislincp/air-ui';
const images = ['#247cbe', '#ad4f27'].map(
  (fill) =>
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 140"><rect fill="${fill}" width="220" height="140"/><circle fill="white" cx="150" cy="52" r="25"/><path fill="#0003" d="M0 140L75 40L220 140Z"/></svg>`,
    ),
);
export default function Example() {
  const [index, setIndex] = useState(-1);
  return (
    <Space>
      {images.map((src, i) => (
        <button
          key={src}
          style={{ padding: 0, border: 0, cursor: 'zoom-in' }}
          onClick={() => setIndex(i)}
        >
          <Image width={116} alt={'风景 ' + (i + 1)} src={src} />
        </button>
      ))}
      <ImagePreview
        images={images}
        index={index}
        onChange={setIndex}
        onClose={() => setIndex(-1)}
      />
    </Space>
  );
}
