import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('card：标题、变体、封面与悬停', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const cards = page.locator('.u-card');
  await expect(cards).toHaveCount(4);
  await expect(cards.nth(0)).toHaveClass(/u-card--raised/);
  await expect(cards.nth(1)).toHaveClass(/u-card--plain/);
  await expect(cards.nth(3)).toHaveClass(/is-hoverable/);
  const cover = cards.nth(3).locator('.u-card__cover img');
  await expect(cover).toHaveAttribute('alt', '蓝绿渐变封面');
  await expect(cover).toBeVisible();
  await captureStep(page, testInfo, '01-entry');
  expect(errors).toEqual([]);
});
