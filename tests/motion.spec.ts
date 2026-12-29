import { expect, test, type Locator } from '@playwright/test';

const motions = (element: Locator) =>
  element.evaluate((el) =>
    el.getAnimations().map((animation) => {
      if (animation instanceof CSSTransition) return animation.transitionProperty;
      if (animation instanceof CSSAnimation) return animation.animationName;
      return animation.id;
    }),
  );
const settle = (element: Locator) =>
  element.evaluate((el) =>
    Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => {}),
  );

test.beforeEach(async ({ page }) => {
  await page.goto('/#/guide/motion');
  await page.getByRole('button', { name: '0.25×' }).click();
});

test('弹层归还焦点后继续退场，立即重新打开不受上次退场影响', async ({ page }) => {
  const open = page.getByRole('button', { name: '打开弹窗' });
  await open.click();
  const dialog = page.locator('.motion-gallery dialog[open]');
  expect(await motions(dialog)).toContain('transform');
  await settle(dialog);
  await page.keyboard.press('Escape');
  await expect(open).toBeFocused();
  const exiting = page.locator('.motion-gallery dialog[data-air-leaving]');
  await expect(exiting).toHaveAttribute('inert', '');
  expect(await motions(exiting)).toContain('opacity');
  await open.press('Enter');
  await settle(dialog);
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(exiting).toHaveCount(0);
  for (const [name, sign] of [
    ['左侧抽屉', -1],
    ['右侧抽屉', 1],
  ] as const) {
    await page.getByRole('button', { name }).click();
    const x = await dialog.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    expect(x * sign).toBeGreaterThan(0);
    await settle(dialog);
    await page.keyboard.press('Escape');
    await expect(exiting).toHaveCount(0);
  }
});

test('滑动标记跟随选择，图片反向翻页后移除旧帧', async ({ page }) => {
  const tabs = page.getByRole('tablist');
  await tabs.getByRole('tab', { name: '月夜' }).click();
  const marker = tabs.locator('.air-indicator');
  expect(await motions(marker)).toContain('transform');
  await tabs.getByRole('tab', { name: '落日' }).click();
  await settle(marker);
  expect(
    await tabs.evaluate((el) => {
      const item = el.querySelector('[aria-selected=true]')!.getBoundingClientRect();
      const mark = el.querySelector('.air-indicator')!.getBoundingClientRect();
      return Math.abs(item.left + item.width / 2 - mark.left - mark.width / 2);
    }),
  ).toBeLessThan(1.5);
  await page.getByRole('button', { name: '预览落日' }).click();
  const frame = page.locator('.air-preview-frame');
  await expect(frame.locator('.air-image-ready')).toHaveAttribute('alt', '风景相册 2');
  await page.keyboard.press('ArrowRight');
  await expect(frame.locator('.air-image-ready')).toHaveAttribute('alt', '风景相册 3');
  expect(await motions(frame.locator('.air-image-old'))).toContain('air-image-leave');
  await page.keyboard.press('ArrowLeft');
  await expect(frame.locator('.air-image-ready')).toHaveAttribute('alt', '风景相册 2');
  await expect(frame).toHaveCSS('--air-shift', '-16px');
  await expect(frame.locator('img')).toHaveCount(1);
});

test('浮层、折叠、通知、标签和排序立即响应并完成过渡', async ({ page }) => {
  const cities = page.getByRole('combobox', { name: '城市' });
  await cities.click();
  const popup = page.getByRole('listbox');
  await settle(popup);
  await page.keyboard.press('Escape');
  await expect(cities).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.air-dropdown[data-air-leaving]')).toHaveCount(1);
  await cities.click();
  await expect(popup).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('.air-accordion__trigger').click();
  expect(await motions(page.locator('.air-fold'))).toContain('grid-template-rows');
  await page.locator('.air-accordion__trigger').click();
  await expect(page.locator('.air-fold')).toHaveCount(0);
  await page.getByRole('button', { name: '发送通知' }).click();
  await page.getByRole('button', { name: '关闭通知' }).click();
  await expect(page.locator('.air-toast[inert]')).toHaveCount(1);
  await page.getByRole('button', { name: '移除 风景' }).click();
  await expect(page.locator('.air-tag[inert]')).toHaveCount(1);
  await page.getByRole('button', { name: '下移第1项' }).click();
  expect(await motions(page.locator('.air-reorder li').first())).toContain('air-move');
  await expect(page.locator('.air-toast,.air-tag')).toHaveCount(0);
  await page.getByRole('button', { name: '增加进度' }).click();
  expect(await motions(page.locator('progress[value]'))).toContain('--air-progress-value');
  await page.getByRole('button', { name: '显示内容' }).click();
  expect(await motions(page.locator('.air-reveal').first())).toContain('air-fade-in');
});

for (const mode of ['系统偏好', '手动关闭']) {
  test(mode + '下直接更新，离开文档页面后清除速度设置', async ({ page }) => {
    if (mode === '系统偏好') await page.emulateMedia({ reducedMotion: 'reduce' });
    else await page.getByRole('button', { name: '关闭', exact: true }).click();
    await expect(page.getByRole('button', { name: '关闭', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await page.getByRole('button', { name: '打开弹窗' }).click();
    expect(await motions(page.locator('dialog[open]'))).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-air-leaving]')).toHaveCount(0);
    await page.getByRole('button', { name: '下移第1项' }).click();
    expect(await motions(page.locator('.air-reorder li').first())).toEqual([]);
    expect(await motions(page.locator('.air-skeleton').first())).toEqual([]);
    await page.goto('/#/guide/theme');
    await expect(page.locator('html')).not.toHaveAttribute('data-air-motion', /.+/);
  });
}

test('搜索下拉框退场中重开会重新聚焦，抽屉入场中展开浮层仍对齐', async ({ page }) => {
  await page.goto('/#/components/select/long-list');
  await page.locator('#long-list').waitFor();
  await page.evaluate(() => (document.documentElement.dataset.airMotion = 'slow'));
  const city = page.getByRole('combobox', { name: '城市', exact: true });
  await city.click();
  await settle(page.getByRole('listbox'));
  await page.keyboard.press('Escape');
  await city.click();
  await expect(page.getByRole('searchbox', { name: '筛选城市' })).toBeFocused();
  await page.keyboard.press('Escape');
  await page.goto('/#/patterns');
  await page.getByRole('button', { name: '侧栏', exact: true }).click();
  const input = page.getByRole('combobox', { name: '侧栏城市' });
  await input.focus();
  const popup = page.getByRole('listbox');
  await expect(popup).toBeVisible();
  const x = (locator: Locator) => locator.evaluate((e) => e.getBoundingClientRect().x);
  expect(Math.abs((await x(popup)) - (await x(input)))).toBeLessThan(2);
});

test('下一张图片尚未加载时保留上一帧，完成后再交叉淡化', async ({ page }) => {
  await page.getByRole('button', { name: '预览晨雾' }).click();
  const frame = page.locator('.air-preview-frame');
  await expect(frame.locator('.air-image-ready')).toHaveAttribute('alt', '风景相册 1');
  // Hold the second image's load event so even cached data URLs exercise the pending state.
  await page.evaluate(() => {
    function hold(event: Event) {
      if (!(event.target instanceof HTMLImageElement) || event.target.alt !== '风景相册 2') return;
      event.stopImmediatePropagation();
      document.removeEventListener('load', hold, true);
    }
    document.addEventListener('load', hold, true);
  });
  await page.keyboard.press('ArrowRight');
  const next = frame.locator('img[alt="风景相册 2"]');
  await expect(next).toHaveCSS('visibility', 'hidden');
  await expect(frame.locator('[aria-hidden]')).toBeVisible();
  await expect(frame.locator('.air-preview-loading')).toHaveCSS('opacity', '1');
  await expect(frame.getByRole('status', { name: '图片加载中' })).toBeVisible();
  await next.dispatchEvent('load');
  await expect(frame.locator('.air-spinner')).toHaveCount(0);
  await expect(next).toHaveCSS('visibility', 'visible');
  await expect(frame.locator('img')).toHaveCount(1);
});
