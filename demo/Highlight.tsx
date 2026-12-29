import { useMemo } from 'react';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';

hljs.registerLanguage('typescript', typescript);

export default function Highlight({ text }: { text: string }) {
  const html = useMemo(() => hljs.highlight(text, { language: 'typescript' }).value, [text]);
  return <code dangerouslySetInnerHTML={{ __html: html }} />;
}
