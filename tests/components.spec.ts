import { expect, test } from '@playwright/test';

test('数字草稿清空后失焦不会回填旧值', async ({ page }) => {
  await page.goto('/#/components/input-number/clear');
  const input = page.getByRole('spinbutton', { name: '库存上限' });
  await input.fill('84');
  await page.getByRole('button', { name: '清空', exact: true }).click();
  await input.blur();
  await expect(input).toHaveValue('');
  await expect(page.getByText('当前上限 · 不限')).toBeVisible();
});

test('虚拟列表跳转后允许向上滚动', async ({ page }) => {
  await page.goto('/#/components/virtual-list');
  const list = page.getByRole('list', { name: '记录' });
  await page.getByRole('button', { name: '跳到第 500 条' }).click();
  await expect(list.getByText('记录 500', { exact: true })).toBeInViewport();
  await list.hover();
  await page.mouse.wheel(0, -450);
  await expect(list.getByText('记录 492', { exact: true })).toBeInViewport();
  await expect(list.getByText('记录 500', { exact: true })).not.toBeInViewport();
});

test('单选清空和重选，回车跳过禁用首项', async ({ page }) => {
  await page.goto('/#/components/select/states');
  const field = page.getByRole('combobox', { name: '项目状态' });
  await page.getByRole('button', { name: '清空项目状态' }).click();
  await expect(field).toBeFocused();
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  await field.press('Enter');
  await expect(page.getByRole('option', { name: '已归档' })).toBeDisabled();
  await page.keyboard.press('Enter');
  await expect(field).toHaveText('进行中');
  await page.getByRole('switch', { name: '加载中' }).click();
  await expect(field).toBeDisabled();
  await expect(field).toHaveAttribute('aria-busy', 'true');
  await expect(field.locator('.air-spinner')).toHaveAttribute('aria-hidden', 'true');
});

test('多选折叠标签，无搜索也可键盘切换，按开头匹配', async ({ page }) => {
  await page.goto('/#/components/multi-select/tags');
  const field = page.getByRole('combobox', { name: '文件类型' });
  await expect(field).toContainText('+2');
  await expect(field.getByRole('button')).toHaveCount(0);
  await field.press('Enter');
  await expect(page.getByRole('listbox')).toBeVisible();
  await expect(page.getByLabel('筛选文件类型')).toHaveCount(0);
  await field.press('End');
  await field.press('Enter');
  await expect(field).toContainText('+3');
  await field.press('Escape');
  await page.getByRole('switch', { name: '按开头搜索' }).click();
  await field.click();
  const input = page.getByLabel('筛选文件类型');
  await input.fill('缩');
  await expect(page.getByRole('option')).toHaveCount(0);
  await input.fill('压');
  await expect(page.getByRole('option')).toHaveCount(1);
  await input.fill('');
  await input.press('Backspace');
  await expect(field).toContainText('+3');
});

test('开关和复选框支持原生表单、重置、只读和引用', async ({ page }) => {
  await page.goto('/#/components/checkbox/form');
  const pdf = page.getByRole('checkbox', { name: 'PDF' });
  await expect(pdf).toBeChecked();
  await pdf.uncheck();
  await page.locator('form').getByRole('checkbox', { name: '图片' }).check();
  await page.getByRole('button', { name: '读取格式' }).click();
  await expect(page.locator('form output')).toHaveText('图片');
  await page.getByRole('button', { name: '重置', exact: true }).click();
  await expect(pdf).toBeChecked();
  await page.goto('/#/components/switch/form');
  const locked = page.getByRole('switch', { name: '只读' });
  await locked.click();
  await expect(locked).toBeChecked();
  await page.getByRole('button', { name: '聚焦通知开关' }).click();
  await expect(page.getByRole('switch', { name: '接收通知' })).toBeFocused();
});

test('标签页跳过禁用项，关闭后选中相邻面板', async ({ page }) => {
  await page.goto('/#/components/tabs/panel');
  const tabs = page.getByRole('tablist', { name: '工作区' });
  await tabs.getByRole('tab', { name: '概览' }).press('ArrowRight');
  await expect(tabs.getByRole('tab', { name: '笔记' })).toBeFocused();
  await expect(page.getByRole('tabpanel')).toHaveText('工作笔记');
  await page.keyboard.press('Delete');
  await expect(tabs.getByRole('tab', { name: '草稿' })).toBeFocused();
  await tabs.getByRole('button', { name: '关闭草稿' }).click();
  await expect(page.getByRole('tabpanel')).toHaveText('项目概览');
});

test('卡片键盘激活和提示关联实际焦点', async ({ page }) => {
  await page.goto('/#/components/card/interactive');
  const card = page.getByRole('button', { name: /项目笔记/ });
  await card.press('Space');
  await expect(card).toHaveAttribute('aria-pressed', 'true');
  await card.press('Enter');
  await expect(card).toHaveAttribute('aria-pressed', 'false');
  await page.goto('/#/components/tooltip');
  const trigger = page.getByRole('button', { name: '保存草稿' });
  await trigger.focus();
  await expect(trigger).toHaveAccessibleDescription('将文章保存在本地');
  await trigger.press('Escape');
  await expect(page.getByRole('tooltip')).toHaveCount(0);
});

test('表格支持排序、跨排序选择、空和加载反馈', async ({ page }) => {
  await page.goto('/#/components/table/data');
  const table = page.getByRole('table', { name: '文件列表' });
  await table.getByRole('checkbox', { name: '选择第2行' }).check();
  const header = table.getByRole('columnheader', { name: '大小' });
  await header.getByRole('button').click();
  await expect(header).toHaveAttribute('aria-sort', 'ascending');
  await expect(table.getByRole('row').last()).toContainText('cover.png');
  await expect(table.getByRole('row').last().getByRole('checkbox')).toBeChecked();
  await table.getByRole('checkbox', { name: '全选当前行' }).check();
  await expect(page.getByText('已选 3 项')).toBeVisible();
  await page.getByRole('switch', { name: '空列表' }).click();
  await expect(table.getByRole('status')).toHaveText('没有文件');
  await page.getByRole('switch', { name: '加载文件' }).click();
  const spinner = table.getByRole('status', { name: '加载中' });
  await expect(spinner).toHaveClass('air-spinner');
  await expect(spinner).toHaveCSS('animation-name', 'air-spin');
  await expect(table).toHaveAttribute('aria-busy', 'true');
  await expect(header.getByRole('button')).toBeDisabled();
  await page.getByRole('switch', { name: '加载文件' }).click();
  await expect(spinner).toHaveCount(0);
  await expect(table.getByRole('status')).toHaveText('没有文件');

  const refresh = page.getByRole('switch', { name: '刷新表格' });
  await refresh.click();
  const native = page.locator('#basic + .example .air-table-wrap');
  await expect(native.getByRole('status', { name: '加载中' })).toBeVisible();
  await expect(native.getByRole('row')).toHaveCount(4);
  await refresh.click();
  await expect(native.getByRole('status')).toHaveCount(0);
});

test('对话框和抽屉按需销毁或保留输入', async ({ page }) => {
  await page.goto('/#/components/dialog/lifecycle');
  const open = page.getByRole('button', { name: '编辑草稿' });
  await open.click();
  const field = page.getByRole('textbox', { name: '草稿标题' });
  await field.fill('初始');
  await page.keyboard.press('Escape');
  await expect(page.locator('input[aria-label="草稿标题"]')).toHaveCount(0);
  await page.getByRole('switch', { name: '关闭后保留草稿' }).click();
  await open.click();
  await expect(field).toHaveValue('');
  await field.fill('保留');
  await page.keyboard.press('Escape');
  await open.click();
  await expect(field).toHaveValue('保留');
  await page.keyboard.press('Escape');
  await page.goto('/#/components/drawer');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Drawer');
  await page.getByRole('button', { name: '打开', exact: true }).click();
  await page.getByRole('textbox', { name: '筛选' }).fill('旧值');
  await page.keyboard.press('Escape');
  await expect(page.locator('input[aria-label="筛选"]')).toHaveCount(0);
});

test('通知 ID 更新原消息并手动关闭', async ({ page }) => {
  await page.goto('/#/components/use-toast/update');
  await page.getByRole('button', { name: '开始导出' }).click();
  await expect(page.locator('.air-toast .air-spinner')).toBeVisible();
  await page.getByRole('button', { name: '标为完成' }).click();
  await expect(page.locator('.air-toast')).toHaveCount(1);
  await expect(page.locator('.air-toast')).toContainText('导出完成');
  await page.getByRole('button', { name: '关闭消息' }).click();
  await expect(page.locator('.air-toast')).toHaveCount(0);
});

test('文件拒收返回具体原因并允许重新选择', async ({ page }) => {
  await page.goto('/#/components/file-picker/limits');
  const input = page.locator('input[type=file]').last();
  const image = { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('test') };
  const output = page.locator('.stage output').last();
  await input.setInputFiles([image, image, image]);
  await expect(output).toContainText('一次最多两张');
  await input.setInputFiles({ ...image, buffer: Buffer.alloc(1024 * 1024 + 1) });
  await expect(output).toContainText('单张超过');
  await input.setInputFiles({ ...image, mimeType: 'text/plain' });
  await expect(output).toContainText('只接受图片');
  await input.setInputFiles(image);
  await expect(output).toHaveText('已选 1 张图片');
});

test('紧凑模式按区域继承，默认尺寸和纯图标按钮比例保持稳定', async ({ page }) => {
  await page.goto('/#/components/button/compact');
  const group = page.getByRole('group', { name: '紧凑按钮' });
  const buttons = group.locator('.air-btn');
  await expect(buttons).toHaveCount(4);
  const sizes = () => buttons.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
  await expect(group.getByRole('link', { name: '使用指南' })).toHaveCSS('font-size', '11.5px');
  await expect(group.getByRole('button', { name: '新增' })).toHaveCSS('width', '24px');
  expect(await sizes()).toEqual([24, 26, 32, 36]);

  await group.evaluate(node => node.removeAttribute('data-air-density'));
  expect(await sizes()).toEqual([24, 30, 36, 42]);
  await page.locator('html').evaluate(node => node.dataset.airDensity = 'compact');
  expect(await sizes()).toEqual([24, 26, 32, 36]);
  await group.evaluate(node => node.dataset.airDensity = 'default');
  expect(await sizes()).toEqual([24, 30, 36, 42]);
});

test('全局紧凑模式覆盖弹窗，关闭按钮保持正方形', async ({ page }) => {
  await page.goto('/#/components/dialog/basic');
  await page.locator('html').evaluate(node => node.dataset.airDensity = 'compact');
  await page.getByRole('button', { name: '打开', exact: true }).first().click();
  const preview = page.getByRole('dialog', { name: '预览' });
  await expect(preview.getByRole('button', { name: '完成' })).toHaveCSS('height', '32px');
  const close = preview.getByRole('button', { name: '关闭' });
  await expect(close).toHaveCSS('height', '26px');
  await expect(close).toHaveCSS('width', '26px');
  await close.click();
  await expect(preview).toBeHidden();
});

test('弹窗自身聚焦时隐藏轮廓，Tab 进入按钮后保留焦点提示', async ({ page }) => {
  await page.goto('/#/components/dialog/basic');
  const trigger = page.getByRole('button', { name: '打开', exact: true }).first();
  await trigger.press('Enter');
  const dialog = page.getByRole('dialog', { name: '预览' });
  await dialog.focus();
  await expect(dialog).toBeFocused();
  await expect(dialog).toHaveCSS('outline-style', 'none');
  await page.keyboard.press('Tab');
  const close = dialog.getByRole('button', { name: '关闭' });
  await expect(close).toBeFocused();
  await expect(close).not.toHaveCSS('box-shadow', 'none');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('小号分段页签保留方向键与焦点，数量角标不继承导航字号', async ({ page }) => {
  await page.goto('/#/components/tabs');
  const tabs = page.getByRole('tablist', { name: '展示方式' });
  await tabs.getByRole('tab', { name: '列表' }).press('ArrowRight');
  const grid = tabs.getByRole('tab', { name: '网格' });
  await expect(grid).toBeFocused();
  await expect(grid).toHaveAttribute('aria-selected', 'true');
  await expect(grid).toHaveCSS('font-size', '12.5px');
  await expect(tabs.locator('.air-indicator')).toHaveCSS('height', await grid.evaluate((el: HTMLElement) => el.offsetHeight + 'px'));
  await page.goto('/#/components/sidebar');
  const nav = page.getByRole('navigation', { name: '邮箱' });
  await expect(nav.locator('.air-nav-item').first()).toHaveCSS('font-size', '13px');
  await expect(nav.locator('.air-nav-item__badge')).toHaveCSS('font-size', '11px');
});

test('小号复选框保留整行点击和键盘焦点', async ({ page }) => {
  await page.goto('/#/components/checkbox');
  const all = page.getByRole('checkbox', { name: '全选' }).first();
  await all.focus();
  await page.keyboard.press('Tab');
  const box = page.locator('.air-checkbox:has(input:focus-visible)');
  await expect(box).toHaveCSS('width', '15px');
  await expect(box).toHaveCSS('outline-style', 'solid');
  await box.locator('..').getByText('图片').click();
  await expect(all).not.toBeChecked();
});

test('排序显示真实插入边，松手后清除指示并保留按钮操作', async ({ page }) => {
  await page.goto('/#/components/reorder-list');
  const list = page.getByRole('list', { name: '栏目' });
  const rows = list.getByRole('listitem');
  await list.scrollIntoViewIfNeeded();
  const first = rows.first();
  await expect(first.getByRole('button', { name: '移除第1项' })).toHaveCSS('width', '24px');
  const grip = first.locator('.air-grip');
  await grip.hover();
  const target = (await rows.last().locator('.air-grip').boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(target.x + 6, target.y + 9, { steps: 15 });
  await page.mouse.move(target.x + 7, target.y + 10);
  await expect(rows.last()).toHaveAttribute('data-drop', 'after');
  await page.mouse.up();
  await expect(rows.last()).toContainText('概览');
  await expect(list.locator('[data-drop]')).toHaveCount(0);
  await rows.last().getByRole('button', { name: '上移第3项' }).click();
  await expect(rows.nth(1)).toContainText('概览');
});

test('单选与复选共用主题色，保留方向键和系统强制颜色', async ({ page }) => {
  await page.goto('/#/components/radio');
  const group = page.getByRole('radiogroup', { name: '城市' });
  const first = group.getByRole('radio', { name: '杭州' });
  const next = group.getByRole('radio', { name: '上海' });
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.getByRole('button', { name: '切换外观模式' }).click();
    const panel = page.getByRole('dialog', { name: '外观模式' });
    await panel.getByRole('button', { name: colorScheme === 'dark' ? '深色' : '浅色' }).click();
    await page.keyboard.press('Escape');
    await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
    await expect(first).toBeChecked();
    await expect(first).toHaveCSS('appearance', 'none');
    const accent = colorScheme === 'dark' ? 'rgb(10, 132, 255)' : 'rgb(0, 113, 227)';
    await expect(first).toHaveCSS('background-color', accent);
    await expect(first).toHaveCSS('border-top-color', accent);
    await page.goto('/#/components/checkbox');
    await expect(page.locator('.air-checkbox:has(input:checked)').first()).toHaveCSS('background-color', accent);
    await page.goto('/#/components/radio');
  }
  await first.press('ArrowRight');
  await expect(next).toBeChecked();
  await expect(next).toBeFocused();
  await expect(next).toHaveCSS('outline-style', 'solid');
  await expect(first).not.toBeChecked();
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(next).toHaveCSS('appearance', 'auto');
});

test('隐藏排序箭头后可以拖拽、键盘排序和移除', async ({ page }) => {
  await page.goto('/#/components/reorder-list');
  const list = page.getByRole('list', { name: '导航顺序' });
  const rows = list.getByRole('listitem');
  const grips = list.locator('.air-grip');
  await expect(grips).toHaveCount(3);
  await expect(grips.first().locator('svg')).toHaveCSS('pointer-events', 'none');
  await expect(list.getByRole('button', { name: /^[上下]移第/ })).toHaveCount(0);
  await list.scrollIntoViewIfNeeded();
  await grips.first().hover();
  const target = (await grips.last().boundingBox())!;
  await page.mouse.down();
  await page.mouse.move(target.x + 6, target.y + 9, { steps: 15 });
  await page.mouse.move(target.x + 7, target.y + 10);
  await expect(rows.last()).toHaveAttribute('data-drop', 'after');
  await page.mouse.up();
  await expect(rows.last()).toContainText('首页');
  await grips.last().press('ArrowUp');
  await expect(rows.nth(1)).toContainText('首页');
  await expect(grips.nth(1)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(grips.last()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(rows.last()).toContainText('首页');
  await list.getByRole('button', { name: '移除第3项' }).click();
  await list.getByRole('button', { name: '移除第2项' }).click();
  await expect(grips).toHaveCount(1);
  await expect(grips.first()).toHaveAttribute('draggable', 'false');
  await expect(grips.first()).not.toHaveAttribute('tabindex', '0');
});
