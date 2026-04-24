import { test, expect } from '@playwright/test';

test('verify loading page', async ({ page }) => {
  await page.goto('http://localhost:5173/loading');
  await expect(page.locator('h1')).toContainText('RST FLUX');
  await page.screenshot({ path: 'screenshots/loading.png' });
});

test('verify dashboard page', async ({ page }) => {
  await page.goto('http://localhost:5173/dashboard');
  await expect(page.locator('h2').first()).toContainText('Active Tasks');
  await page.screenshot({ path: 'screenshots/dashboard.png' });
});

test('verify faults page', async ({ page }) => {
  await page.goto('http://localhost:5173/faults');
  await expect(page.locator('h2').first()).toContainText('CRITICAL_FAULTS');
  await page.screenshot({ path: 'screenshots/faults.png' });
});

test('verify stock page', async ({ page }) => {
  await page.goto('http://localhost:5173/stock');
  await expect(page.locator('h2').first()).toContainText('Stock Ledger');
  await page.screenshot({ path: 'screenshots/stock.png' });
});
