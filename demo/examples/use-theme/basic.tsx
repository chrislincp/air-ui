// 在顶层共享外观偏好
import { createContext, use, type ReactNode } from 'react';
import { ThemeToggle, useTheme } from '@chrislincp/air-ui';

export const Appearance = createContext<ReturnType<typeof useTheme> | null>(null);

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const theme = useTheme({ defaultMode: 'light' });
  return <Appearance value={theme}>{children}</Appearance>;
}

function Controls() {
  const theme = use(Appearance)!;
  return <ThemeToggle mode={theme.mode} onChange={theme.setMode} />;
}

export default function Example() {
  const theme = use(Appearance);
  return theme ? (
    <Controls />
  ) : (
    <AppearanceProvider>
      <Controls />
    </AppearanceProvider>
  );
}
