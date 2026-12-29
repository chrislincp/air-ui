import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#/patterns');
});

test('候选选择、编辑中间值和禁用多选', async ({ page }) => {
  const city = page.getByRole('combobox', { name: '城市', exact: true });
  await city.fill('京');
  await city.press('Enter');
  await expect(city).toHaveValue('北京');
  const amount = page.getByRole('spinbutton');
  await amount.fill('1');
  await expect(amount).toHaveValue('1');
  await amount.press('5');
  await amount.press('0');
  await amount.press('Enter');
  await expect(amount).toHaveValue('150');
  await amount.fill('500');
  await amount.blur();
  await expect(amount).toHaveValue('200');
  const remove = page.getByRole('button', { name: '移除 杭州' });
  await expect(remove).toBeDisabled();
  await page.getByLabel('锁定选择').uncheck();
  await remove.click();
  await expect(remove).toHaveCount(0);
});

test('确认框锁定、取消聚焦、抽屉内下拉逐层退出', async ({ page }) => {
  await page.getByText('锁定确认框').click();
  const dlg = page.getByRole('dialog');
  await page.keyboard.press('Escape');
  await page.mouse.click(4, 4);
  await expect(dlg).toBeVisible();
  await expect(dlg.getByLabel('关闭弹窗')).toBeDisabled();
  await page.getByText('模拟完成').click();
  await page.getByText('恢复默认').click();
  await expect(dlg.getByText('取消')).toBeFocused();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: '侧栏' }).click();
  await dlg.getByRole('combobox').click();
  await expect(dlg.getByRole('listbox')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dlg.getByRole('listbox')).toHaveCount(0);
  await expect(dlg).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dlg).toHaveCount(0);
});

test('菜单键盘、浮层回焦与图片预览', async ({ page }) => {
  const trigger = page.getByText('查看条件');
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await page.getByText('更多操作').click();
  await page.keyboard.press('End');
  await expect(page.getByText('重置数量')).toBeFocused();
  await page.keyboard.press('Escape');
  await page.getByAltText('示例 1').click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByAltText('图片预览 2')).toBeVisible();
});

test('动态行高、分批渲染、排序与选择文件', async ({ page }) => {
  const rows = page.getByRole('list', { name: '虚拟列表' }).getByRole('listitem');
  await page.getByText('第 500 项').click();
  await expect(page.getByText('记录 500', { exact: true })).toBeInViewport();
  expect(await rows.count()).toBeLessThan(30);
  await page.getByText('分批加载').click();
  await expect(page.getByText('批次记录 7', { exact: true })).toBeAttached();
  await page.getByLabel('下移第1项').click();
  await expect(page.locator('.air-reorder li').first()).toContainText('说明');
  const file = page.locator('input[type=file]');
  await file.setInputFiles({
    name: 'bad.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('file'),
  });
  await expect(page.getByRole('alert')).toBeVisible();
  await file.setInputFiles({
    name: 'photo.png',
    mimeType: 'image/png',
    buffer: Buffer.from('file'),
  });
  await expect(page.getByText('photo.png')).toBeVisible();
  await expect(file).toHaveValue('');
});

test('搜索快捷键、命令面板和选择器首尾键', async ({ page }) => {
  await page.getByRole('button', { name: '恢复默认' }).press('/');
  await expect(page.getByRole('searchbox', { name: '过滤城市' })).toBeFocused();
  await page.keyboard.press('Control+k');
  const search = page.getByRole('dialog', { name: '快速命令面板' }).getByRole('searchbox');
  await search.fill('选择器与多选');
  await search.press('Enter');
  const project = page.getByRole('combobox', { name: '选择项目' });
  await project.press('End');
  await project.press('Enter');
  await expect(project).toHaveAttribute('data-value', 'admin');
  await project.press('Home');
  await project.press('Enter');
  await expect(project).toHaveAttribute('data-value', 'atlas');
  await project.dispatchEvent('keydown', { key: '黑' });
  await project.press('Enter');
  await expect(project).toHaveAttribute('data-value', 'ink');
});

test('城市下拉可滚动到底，并按省份或城市筛选', async ({ page }) => {
  await page.goto('/#/components/select/long-list');
  await expect(page.locator('#long-list')).toBeInViewport();
  const city = page.getByRole('combobox', { name: '城市', exact: true });
  await city.click();
  const search = page.getByRole('searchbox', { name: '筛选城市' });
  const options = page.getByRole('option');
  await expect(options).toHaveCount(60);
  await expect(options.last()).not.toBeInViewport();
  await options.first().hover();
  await page.mouse.wheel(0, 3000);
  await expect(options.last()).toBeInViewport();
  await expect(search).toBeInViewport();
  await search.fill('四川');
  await expect(options).toHaveCount(10);
  await search.fill('宜宾');
  await expect(options).toHaveCount(1);
  await search.press('Enter');
  await expect(city).toHaveText('宜宾');
});

test('勾选时保持多选顺序，重新展开后已选置顶', async ({ page }) => {
  await page.getByLabel('锁定选择').uncheck();
  const multi = page.getByRole('combobox', { name: '城市多选' });
  await multi.click();
  const options = page.getByRole('option');
  await expect(options).toHaveCount(3);
  await options.last().click();
  await expect(options.last()).toContainText('北京');
  await page.keyboard.press('Escape');
  await multi.click();
  await expect(options.nth(1)).toContainText('杭州');
  await page.keyboard.press('Backspace');
  await expect(multi).not.toContainText('北京');
});
