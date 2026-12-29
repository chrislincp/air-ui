import { test, expect } from '@playwright/test';
import * as air from '../src';

test('覆盖全部导出、示例源码和窄屏布局', async ({ page }) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await page.goto('/#/components');
  const links = await page
    .locator('.gallery a')
    .evaluateAll((a) => a.map((e) => e.getAttribute('href')!));
  expect(links.length).toBeGreaterThan(55);
  const seen = new Set<string>();
  for (const href of links) {
    await page.goto('/' + href);
    await expect(page.locator('.rail a[aria-current]')).toHaveAttribute('href', href);
    await expect(page.locator('.article')).toHaveCount(1);
    await expect(page.locator('.sample').first()).toBeAttached();
    await expect(page.locator('#api')).toBeAttached();
    for (const name of await page.locator('.article section>h3').allTextContents()) seen.add(name);
    expect(await page.evaluate(() => document.body.scrollWidth <= innerWidth), href).toBeTruthy();
  }
  expect(Object.keys(air).filter((n) => !seen.has(n))).toEqual([]);
  await page.setViewportSize({ width: 375, height: 760 });
  for (const href of ['#/guide/start', '#/guide/theme', '#/patterns', '#/components', ...links]) {
    await page.goto('/' + href);
    await expect(page.locator('.rail a[aria-current]')).toHaveAttribute('href', href);
    expect
      .soft(await page.evaluate(() => document.body.scrollWidth <= innerWidth), href)
      .toBeTruthy();
  }
  expect(errors).toEqual([]);
});
test('快捷搜索、锚点、刷新、前进后退与展开分类', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '数据录入' }).click();
  await page.keyboard.press('Control+k');
  const search = page.getByRole('searchbox', { name: '搜索文档' });
  await search.fill('下拉框');
  await search.press('Enter');
  await expect(page).toHaveURL(/#\/components\/select$/);
  await expect(page.locator('.rail a[aria-current]')).toBeInViewport();
  await page.locator('.toc').getByText('API').click();
  await page.reload();
  await expect(page.locator('#api')).toBeInViewport();
  await page.goBack();
  await expect(page.locator('h1')).toBeInViewport();
  await page.goForward();
  await expect(page.locator('#api')).toBeInViewport();
  await page.setViewportSize({ width: 390, height: 800 });
  await page.getByLabel('文档导航', { exact: true }).click();
  await page.locator('.rail').getByText('快速开始').click();
  await expect(page.locator('.welcome')).toBeVisible();
  await expect(page.locator('.rail')).toBeHidden();
});
test('代码复制、示例重置和主题持久化', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#/components/input');
  const ex = page.locator('.example').first();
  await ex.getByRole('textbox').fill('ABC');
  await ex.getByRole('button', { name: '重置示例' }).click();
  await expect(ex.getByRole('textbox')).toHaveValue('杭州');
  await ex.getByText('查看代码').click();
  const code = await ex.locator('pre').innerText();
  expect(code).toContain("from '@chrislincp/air-ui'");
  await ex.getByRole('button', { name: '复制代码' }).click();
  await expect(ex.getByRole('button', { name: '已复制' })).toBeVisible();
  expect((await page.evaluate(() => navigator.clipboard.readText())).trim()).toBe(code.trim());
  await page.getByLabel('主题与强调色').click();
  await page.getByText('深色', { exact: true }).click();
  await page.getByRole('button', { name: '莓色' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'rose');
});
