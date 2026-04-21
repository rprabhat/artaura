import { test, expect } from '@playwright/test';

test.describe('Voting Flow', () => {
  test('User can view pending submissions on /vote', async ({ page }) => {
    await page.goto('/vote');
    await expect(page.locator('h1')).toContainText('Community Voting');
    await page.waitForSelector('button:has-text("Endorse")', { timeout: 10000 });
    const submissionCards = page.locator('button:has(img)');
    await expect(submissionCards.first()).toBeVisible();
  });

  test('User can endorse a submission', async ({ page }) => {
    await page.goto('/vote');
    await page.waitForSelector('button:has-text("Endorse")', { timeout: 10000 });
    await page.locator('button:has(img)').first().click();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await page.fill('input[type="email"]', 'testvoter@example.com');
    await page.click('button:has-text("✓ Endorse")');
    await expect(page.locator('text=Thank you for voting!')).toBeVisible({ timeout: 5000 });
  });

  test('User can pass on a submission', async ({ page }) => {
    await page.goto('/vote');
    await page.waitForSelector('button:has(img)');
    await page.locator('button:has(img)').first().click();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await page.fill('input[type="email"]', 'passvoter@example.com');
    await page.click('button:has-text("Pass")');
    await expect(page.locator('text=Thank you for voting!')).toBeVisible({ timeout: 5000 });
  });

  test('User cannot vote twice on same submission (shows error)', async ({ page }) => {
    await page.goto('/vote');
    await page.waitForSelector('button:has(img)');
    
    const submissionCard = page.locator('button:has(img)').first();
    await submissionCard.click();
    
    await page.fill('input[type="email"]', 'duplicate@example.com');
    await page.click('button:has-text("✓ Endorse")');
    await expect(page.locator('text=Thank you for voting!')).toBeVisible({ timeout: 5000 });
    
    await page.goto('/vote');
    await page.waitForSelector('button:has(img)');
    
    await page.locator('button:has(img)').first().click();
    await page.fill('input[type="email"]', 'duplicate@example.com');
    await page.click('button:has-text("✓ Endorse")');
    await expect(page.locator('text=Already voted')).toBeVisible({ timeout: 5000 });
  });

  test('Vote submission completes successfully', async ({ page }) => {
    await page.goto('/vote');
    await page.waitForSelector('button:has(img)');
    
    await page.locator('button:has(img)').first().click();
    
    const uniqueEmail = `newvoter${Date.now()}@example.com`;
    await page.fill('input[type="email"]', uniqueEmail);
    await page.click('button:has-text("✓ Endorse")');
    await expect(page.locator('text=Thank you for voting!')).toBeVisible({ timeout: 5000 });
  });
});