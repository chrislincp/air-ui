// 导航分组和角标
import { useState } from 'react';
import { Sidebar, SidebarHeader, SidebarFooter, NavGroup, NavItem } from '@chrislincp/air-ui';

export default function Example() {
  const [page, setPage] = useState('未读');
  return (
    <Sidebar size="sm">
      <SidebarHeader>收件箱</SidebarHeader>
      <NavGroup label="邮箱">
        {['未读', '已发送'].map((name, i) => (
          <NavItem
            active={name === page}
            key={name}
            badge={i ? null : 3}
            onClick={() => setPage(name)}
          >
            {name}
          </NavItem>
        ))}
      </NavGroup>
      <SidebarFooter>同步完成</SidebarFooter>
    </Sidebar>
  );
}
