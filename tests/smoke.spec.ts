import { test, expect } from '@playwright/test';

const routes = [
  '/',
  '/submit',
  '/vote',
  '/gallery',
  '/impact',
  '/dashboard/artist',
  '/dashboard/council',
];

routes.forEach((route) => {
  test(`Route ${route} returns 200`, async ({ page }) => {
    const response = await page.goto(route, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
  });
});