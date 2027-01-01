import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/#/components/date-range-picker');
});

test('反选、预览和确认分开，取消或点外关闭不触发改动', async ({ page }) => {
  const trigger = page.getByRole('button', { name: /^统计日期/ });
  const panel = page.getByRole('dialog', { name: '统计日期' });
  const day = (name: string) => panel.getByRole('button', { name, exact: true });
  await trigger.click();
  await expect(panel.getByRole('group')).toHaveCount(2);
  await expect(day('2027-01-02')).toBeDisabled();
  await expect(day('2027-01-01')).toBeFocused();
  await day('2026-12-31').click();
  await expect(day('应用')).toBeDisabled();
  await day('2026-12-03').hover();
  await expect(panel.locator('.is-in-range')).toHaveCount(29);
  await day('2026-12-03').click();
  await expect(panel.getByRole('status')).toContainText('共 29 天');
  await expect(trigger).toContainText('2027-01-01');
  await day('应用').click();
  await expect(trigger).toHaveText('2026-12-03 至 2026-12-31');
  await expect(trigger).toBeFocused();
  for (const action of ['取消', 'Esc', 'outside']) {
    await trigger.click();
    await day('最近 30 天').click();
    if (action === '取消') await day('取消').click();
    else if (action === 'Esc') await page.keyboard.press('Escape');
    else await page.locator('h1').first().click();
    await expect(panel).toBeHidden();
    await expect(trigger).toHaveText('2026-12-03 至 2026-12-31');
  }
});

test('键盘跨年翻页、选中同一天和窄屏单月', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 760 });
  const trigger = page.getByRole('button', { name: /^统计日期/ });
  await trigger.press('Enter');
  const panel = page.getByRole('dialog', { name: '统计日期' });
  await expect(panel.getByRole('group')).toHaveCount(1);
  await page.keyboard.press('ArrowLeft');
  await expect(panel.getByRole('button', { name: '2026-12-31' })).toBeFocused();
  await page.keyboard.press('PageUp');
  await expect(panel.getByRole('button', { name: '2026-11-30' })).toBeFocused();
  await page.keyboard.press('Shift+PageUp');
  await expect(panel.getByRole('button', { name: '2025-11-30' })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Space');
  await expect(panel.getByRole('status')).toContainText('共 1 天');
  expect(await panel.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await panel.getByRole('button', { name: '应用' }).click();
  await expect(trigger).toHaveText('2025-11-30');
});

test('在模态内限制首尾，闰日可选，Esc 先关日历', async ({ page }) => {
  await page.getByRole('button', { name: '选择档期' }).click();
  const modal = page.getByRole('dialog', { name: '春季档期' });
  const trigger = modal.getByRole('button', { name: /^活动日期/ });
  await trigger.click();
  const calendar = modal.getByRole('dialog', { name: '活动日期' });
  await expect(calendar.getByRole('button', { name: '2024-02-27' })).toBeDisabled();
  await expect(calendar.getByRole('button', { name: '2024-03-04' })).toBeDisabled();
  await calendar.getByRole('button', { name: '2024-02-29' }).click();
  await page.keyboard.press('Escape');
  await expect(calendar).toBeHidden();
  await expect(modal).toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await calendar.getByRole('button', { name: '2024-02-28' }).click();
  await calendar.getByRole('button', { name: '2024-03-03' }).click();
  await expect(calendar.getByRole('status')).toContainText('共 5 天');
  await calendar.getByRole('button', { name: '应用' }).click();
  await expect(trigger).toHaveText('2024-02-28 至 2024-03-03');
});
