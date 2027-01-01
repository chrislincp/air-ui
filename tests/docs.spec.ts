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
  for (const href of [
    '#/guide/start',
    '#/guide/theme',
    '#/guide/motion',
    '#/patterns',
    '#/components',
    ...links,
  ]) {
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
test('代码复制与示例重置', async ({ page, context }) => {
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
});

test('外观模式与主题色分别切换，浅色文字可见并保留偏好', async ({ page }) => {
  await page.goto('/');
  const mode = page.getByRole('button', { name: '切换外观模式' });
  const accent = page.getByRole('button', { name: '切换主题色' });
  await mode.click();
  const panel = page.getByRole('dialog', { name: '外观模式' });
  await expect(panel.getByRole('button')).toHaveCount(3);
  for (const option of await panel.getByRole('button').all()) {
    await expect(option).not.toHaveCSS('color', 'rgb(255, 255, 255)');
    expect(
      await option.evaluate(
        (el) => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth,
      ),
    ).toBeTruthy();
  }
  await panel.getByRole('button', { name: '深色' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await accent.click();
  await expect(panel).toBeHidden();
  await page.getByRole('button', { name: '莓色' }).click();
  await page.keyboard.press('Escape');
  await expect(accent).toBeFocused();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'rose');
  await page.setViewportSize({ width: 375, height: 720 });
  await mode.click();
  await panel.getByRole('button', { name: '系统' }).click();
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'rose');
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('输入框只有外层焦点环，键盘清空后可继续输入，错误态保持边框颜色', async ({ page }) => {
  await page.goto('/#/components/input');
  // Simulate a host application loading its keyboard focus styles after Air UI.
  await page.addStyleTag({ content: ':focus-visible { outline: 2px solid blue }' });
  const input = page.getByRole('textbox', { name: '名称' });
  await input.click();
  await expect(input).toHaveCSS('outline-style', 'none');
  await expect(page.locator('.air-input-wrap:focus-within')).not.toHaveCSS('box-shadow', 'none');
  await input.press('Tab');
  const clear = page.getByRole('button', { name: '清空' });
  await expect(clear).toBeFocused();
  await clear.press('Enter');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('');
  const danger = 'rgb(209, 42, 13)';
  await page.addStyleTag({ content: `:root { --air-danger: ${danger}; }` });
  for (const slug of ['field', 'textarea']) {
    await page.goto('/#/components/' + slug);
    const field = page.getByRole('textbox', { name: slug === 'field' ? '项目名称' : '反馈内容' });
    await field.fill('');
    await field.blur();
    const invalid = page.locator('.air-input-wrap--invalid, .air-textarea--invalid');
    await expect(invalid).toHaveCount(1);
    await expect(invalid).toHaveCSS('border-top-color', danger);
    await field.focus();
    await expect(field).toHaveCSS('outline-style', 'none');
    await expect(invalid).not.toHaveCSS('box-shadow', 'none');
    await expect(invalid).toHaveCSS('border-top-color', danger);
    await field.fill('有效');
    await expect(invalid).toHaveCount(0);
  }
});

test('独立加载指示器跟随主题色，按钮内跟随按钮文字', async ({ page }) => {
  await page.goto('/#/components/spinner');
  const spinner = page.locator('.sample .air-spinner').first();
  for (const color of ['rgb(190, 50, 95)', 'rgb(30, 160, 120)']) {
    await page.locator('html').evaluate((el, value) => el.style.setProperty('--air-accent', value), color);
    await expect(spinner).toHaveCSS('border-right-color', color);
    await expect(spinner).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
  }
  await page.goto('/#/components/button');
  const button = page.getByRole('button', { name: '提交中' });
  await expect(button.locator('.air-spinner')).toHaveCSS('border-right-color', await button.evaluate(
    (el) => getComputedStyle(el).color,
  ));
});

test('Button 的图标、链接、加载与旧文档入口', async ({ page }) => {
  await page.goto('/#/components/icon-button');
  const main = page.getByRole('main');
  const favorite = main.getByRole('button', { name: '取消收藏' });
  await expect(favorite).toBeInViewport();
  await favorite.click();
  await expect(main.getByRole('button', { name: '收藏' })).toHaveAttribute('aria-pressed', 'false');
  const pending = main.getByRole('button', { name: '提交中' });
  await expect(pending).toBeDisabled();
  await expect(pending).toHaveAttribute('aria-busy', 'true');
  await expect(pending.locator('.air-spinner')).toHaveAttribute('aria-hidden', 'true');
  await page.goto('/#/components/link-button/basic');
  const inactive = main.getByRole('link', { name: '暂不可用' });
  await expect(inactive).toBeInViewport();
  await expect(inactive).toBeDisabled();
  await expect(inactive).not.toHaveAttribute('href', /.+/);
  await expect(main.getByRole('link', { name: 'React 文档' })).toHaveAttribute('target', '_blank');
  await main.getByRole('link', { name: '快速开始' }).click();
  await expect(page).toHaveURL(/#\/guide\/start$/);
});

test('Tag 默认没有移除按钮，选择与移除独立', async ({ page }) => {
  await page.goto('/#/components/tag');
  const stages = page.locator('.stage');
  await expect(stages.first().locator('.air-tag')).toHaveCount(3);
  await expect(stages.first().getByRole('button')).toHaveCount(0);
  const filters = stages.nth(1);
  await expect(filters.getByRole('button', { name: /移除/ })).toHaveCount(0);
  await expect(filters.getByRole('button', { name: '已归档' })).toBeDisabled();
  const filter = filters.getByRole('button', { name: '进行中' });
  await filter.locator('..').click({ position: { x: 4, y: 12 } });
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '移除 杭州' }).click();
  await expect(stages.last().locator('.air-tag')).toHaveCount(2);
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
});

test('通过示例标题搜索，按需加载当前页和代码高亮', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.searchParams.has('air-example') || url.pathname.endsWith('/Highlight.tsx')) {
      requests.push(url.pathname);
    }
  });
  await page.goto('/');
  await expect(page.locator('.welcome')).toBeVisible();
  await page.keyboard.press('Control+k');
  const search = page.getByRole('searchbox', { name: '搜索文档' });
  await search.fill('60 项滚动列表');
  expect(requests).toEqual([]);
  await search.press('Enter');
  await expect(page.locator('#long-list')).toBeAttached();
  expect(requests).toContain('/demo/examples/select/long-list.tsx');
  expect(requests.every((path) => path.startsWith('/demo/examples/select/'))).toBe(true);
  const example = page.locator('#long-list + .example');
  await example.getByText('查看代码').click();
  await expect(example.locator('pre .hljs-keyword').first()).toBeVisible();
  expect(requests).toContain('/demo/Highlight.tsx');
});

test('示例网络请求失败可重新加载，高亮失败仍可看源码并复制', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.route('**/demo/examples/input/basic.tsx?air-example*', (route) => route.abort(), {
    times: 1,
  });
  await page.goto('/#/components/input');
  await expect(page.getByRole('alert')).toContainText('页面加载失败');
  await expect(page.locator('.rail')).toBeVisible();
  await page.getByRole('button', { name: '重新加载' }).click();
  await expect(page.locator('#api')).toBeAttached();
  await page.route('**/demo/Highlight.tsx*', (route) => route.abort());
  const example = page.locator('.example').first();
  await example.getByText('查看代码').click();
  await expect(example.locator('pre')).toContainText('杭州');
  await example.getByRole('button', { name: '复制代码' }).click();
  await expect(example.getByRole('button', { name: '已复制' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('杭州');
});

test('浏览器图标与导航栏复用同一份 Air UI 标志', async ({ page }) => {
  await page.goto('/');
  const icon = await page.locator('link[rel="icon"]').evaluate((el: HTMLLinkElement) => el.href);
  const response = await page.request.get(icon);
  expect(response.headers()['content-type']).toContain('image/svg+xml');
  const logo = page.locator('.wordmark use');
  await expect(logo).toHaveAttribute('href', new URL(icon).pathname + '#logo');
  await expect
    .poll(() => logo.evaluate((el) => (el as SVGUseElement).getBBox().width))
    .toBeGreaterThan(0);
});

test('图标目录支持中英文搜索和按名称复制', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/#/components/icon');
  const grid = page.locator('.sample').nth(1);
  const search = grid.getByLabel('搜索图标', { exact: true });
  expect(air.isIconName('constructor')).toBe(false);
  expect(air.isIconName('Download')).toBe(true);
  await expect(page.getByRole('img', { name: '已保存' })).toBeVisible();
  await expect(grid.locator('button[title] > span svg.lucide')).toHaveCount(air.iconList.length);
  for (const [alias, canonical] of Object.entries({
    Home: 'House', Loader2: 'LoaderCircle', TriangleAlert: 'AlertTriangle', Unlock: 'LockOpen',
  })) {
    expect(air.isIconName(alias)).toBe(true);
    await search.fill(alias);
    await expect(grid.getByText(canonical, { exact: true })).toBeVisible();
    await expect(grid.getByText(alias, { exact: true })).toHaveCount(0);
  }
  await search.fill('互换');
  await expect(grid.getByText('ArrowRightLeft', { exact: true })).toBeVisible();
  await search.fill('拖拽');
  await expect(grid.getByText('GripVertical')).toBeVisible();
  await search.fill('github');
  await expect(grid.locator('svg.lucide-github path')).toHaveCount(2);
  await grid.getByText('Github', { exact: true }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('<Icon name="Github" />');
});
