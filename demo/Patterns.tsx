import { useState } from 'react';
import { Code } from './Docs';
import { Examples } from './Examples';
import patternSource from './Examples?raw';

export default function Patterns() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="pattern">
      <Examples />
      <details onToggle={(e) => setExpanded(e.currentTarget.open)}>
        <summary>查看完整组合源码</summary>
        {expanded && <Code text={patternSource} />}
      </details>
    </div>
  );
}
