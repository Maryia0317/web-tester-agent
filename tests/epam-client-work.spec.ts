import { test, expect } from '@playwright/test';

test('EPAM Client Work scenario', async ({ page }) => {
  await page.goto('https://www.epam.com/');

