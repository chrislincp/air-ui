// 双栏工作区
import { useState } from 'react';
import {
  AppShell,
  Sidebar,
  Main,
  SidebarHeader,
  SidebarFooter,
  NavGroup,
  NavItem,
  PageHeader,
  PageContent,
} from '@chrislincp/air-ui';

export default function Example() {
  const [page, setPage] = useState('全部文件');
  return (
    <AppShell style={{ minHeight: 240 }}>
      <Sidebar>
        <SidebarHeader>工作空间</SidebarHeader>
        <NavGroup label="资料库">
          {['全部文件', '已收藏'].map((name) => (
            <NavItem key={name} active={name === page} onClick={() => setPage(name)}>
              {name}
            </NavItem>
          ))}
        </NavGroup>
        <SidebarFooter>本地</SidebarFooter>
      </Sidebar>
      <Main>
        <PageHeader>
          <strong>{page}</strong>
        </PageHeader>
        <PageContent>{page === '全部文件' ? '24 个文件' : '3 个文件'}</PageContent>
      </Main>
    </AppShell>
  );
}
