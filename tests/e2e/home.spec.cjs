const { test, expect } = require('@playwright/test');

test('Drupal homepage responds without a server error', async ({ page }) => {
  const response = await page.goto('/');
  expect(response).not.toBeNull();
  expect(response.status()).toBe(200);
  await expect(page.locator('body')).toBeVisible();
  await expect(page.locator('body')).not.toContainText('The website encountered an unexpected error');
});
