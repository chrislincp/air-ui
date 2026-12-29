// 滚动到底部继续加载
import { useState, useRef } from 'react';
import { InfiniteScroll } from '@chrislincp/air-ui';

export default function Example() {
  const root = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(10);
  return (
    <div ref={root} style={{ height: 186, overflow: 'auto' }}>
      <InfiniteScroll
        root={root}
        count={count}
        hasMore={count < 60}
        onLoadMore={() => setCount((c) => Math.min(60, c + 10))}
      >
        {Array.from({ length: count }, (_, i) => (
          <p key={i}>记录 {i + 1} / 60</p>
        ))}
      </InfiniteScroll>
    </div>
  );
}
