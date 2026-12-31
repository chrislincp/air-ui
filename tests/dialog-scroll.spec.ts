import { expect, test } from '@playwright/test';

test.use({
  contextOptions: { reducedMotion: 'reduce' },
  launchOptions: { executablePath: process.env.AIR_CHROMIUM, ignoreDefaultArgs: ['--hide-scrollbars'] },
});

test('弹窗内列表正常滚动，嵌套确认框逐层关闭后恢复页面', async ({ page }) => {
  await page.goto('/tests/dialog-scroll.html');
  const trigger = page.getByRole('button', { name: '查看记录' });
  await expect(trigger).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 120));
  const position = () => page.evaluate(() => [window.scrollY, document.body.clientWidth]);
  const before = await position();
  const root = page.locator('html');
  const body = page.locator('dialog[open] > .air-dialog__body').first();
  await trigger.click();
  await expect(root).toHaveCSS('overflow-y', 'hidden');
  expect(await position()).toEqual(before);
  await body.hover();
  await page.mouse.wheel(0, 300);
  const offset = () => body.evaluate(el => el.scrollTop);
  await expect.poll(offset).toBeGreaterThan(0);
  const outer = await offset();
  await page.getByRole('button', { name: '确认选择' }).click();
  await expect(page.locator('dialog[open]')).toHaveCount(2);
  await page.mouse.move(5, 5);
  await page.mouse.wheel(0, 400);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(1);
  await expect(root).toHaveCSS('overflow-y', 'hidden');
  expect(await offset()).toBe(outer);
  expect(await position()).toEqual(before);
  await body.hover();
  await page.mouse.wheel(0, -2000);
  await expect.poll(offset).toBe(0);
  await page.mouse.wheel(0, -400);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(root).not.toHaveCSS('overflow-y', 'hidden');
  expect(await position()).toEqual(before);
  await page.mouse.wheel(0, 300);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before[0]);
});

test('短页面打开抽屉不额外留白，关闭后保留宿主样式', async ({ page }) => {
  await page.goto('/tests/dialog-scroll.html');
  const main = page.locator('main');
  await main.evaluate(el => { el.style.minHeight = '0'; });
  const root = page.locator('html');
  await page.addStyleTag({ content: 'html { overflow-y: auto; }' });
  const width = () => main.evaluate(el => el.clientWidth);
  const before = await width();
  await page.getByRole('button', { name: '筛选' }).click();
  await expect(root).toHaveCSS('overflow-y', 'hidden');
  expect(await width()).toBe(before);
  await page.mouse.click(4, 4);
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(root).toHaveCSS('overflow-y', 'auto');
});

test('自定义滚动条消失后保留原有内容宽度和页面内边距', async ({ page }) => {
  await page.goto('/tests/dialog-scroll.html');
  await page.addStyleTag({ content: '::-webkit-scrollbar { width: 18px; }' });
  const root = page.locator('html');
  await root.evaluate(el => { el.style.paddingInlineEnd = '5px'; });
  const width = () => page.locator('main').evaluate(el => el.clientWidth);
  const before = await width();
  await page.getByRole('button', { name: '查看记录' }).click();
  expect(await width()).toBe(before);
  await page.getByRole('button', { name: '确认选择' }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(1);
  expect(await width()).toBe(before);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[open]')).toHaveCount(0);
  await expect(root).toHaveCSS('padding-inline-end', '5px');
  expect(await width()).toBe(before);
});
