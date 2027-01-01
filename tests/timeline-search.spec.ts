import { expect, test } from '@playwright/test';

test('时间线使用调用方顺序，允许隐藏时间和键盘操作', async ({ page }) => {
  await page.goto('/#/components/timeline');
  const history = page.getByRole('list', { name: '版本记录' });
  await expect(history.getByRole('listitem')).toHaveCount(2);
  await expect(history.locator('time, .air-timeline__label')).toHaveText(['1 月 8 日', '1 月 6 日']);
  await expect(history.locator('.air-timeline__rail[aria-hidden="true"]')).toHaveCount(2);
  const label = history.locator('.air-timeline__label').first();
  await expect(label).toHaveCSS('padding-block-end', '16px');
  await expect(history.locator('.air-timeline__content').first()).toHaveCSS('padding-block-end', '16px');
  const feedback = page.getByRole('list', { name: '反馈进度' });
  await expect(feedback.locator('.air-timeline__label')).toHaveCount(0);
  const toggle = feedback.getByRole('button');
  await toggle.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(feedback).toContainText('新版本已修复');
  await expect(feedback.locator('.air-timeline__label')).toHaveText(['已提交', '已回复']);
  await toggle.press('Space');
  await expect(feedback).not.toContainText('新版本已修复');
  await expect(feedback.locator('.air-timeline__label')).toHaveCount(0);
  await page.setViewportSize({ width: 360, height: 700 });
  await expect(history).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('高亮只处理字面关键词，不执行标签或正则，清空后还原', async ({ page }) => {
  await page.goto('/#/components/highlight-text');
  const sample = page.locator('.sample .stage');
  const search = sample.getByRole('searchbox', { name: '查找关键词' });
  const marks = sample.locator('mark');
  await expect(marks).toHaveText(['导出', '导出']);
  for (const [query, expected] of [['export', 'Export'], ['C++', 'C++'], ['.', '.'], ['<tag>', '<tag>']]) {
    await search.fill(query);
    await expect(marks).toHaveText([expected]);
  }
  await expect(sample.locator('tag')).toHaveCount(0);
  await search.fill('导 导出 C++ export  导出');
  await expect(marks).toHaveText(['导出', 'Export', '导出', 'C++']);
  for (const query of ['[.*]', ' ', '']) {
    await search.fill(query);
    await expect(marks).toHaveCount(0);
  }
  await expect(sample.locator('p')).toHaveText('导出记录保存在 Export/01.txt。导出 C++ 示例时保留 <tag>。');
});
