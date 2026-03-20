import { test, expect } from '@playwright/test';

test('homepage has title and navigation works', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  // Expect the title to contain the user's name
  await expect(page).toHaveTitle(/Andrew Werner/);

  // Click on the Strategy & Administration card
  await page.click('text=Strategy & Administration');

  // Verify that it navigated properly
  await expect(page).toHaveURL(/.*business/);
  
  // Click on the title to navigate back to home
  await page.click('text=Andrew Stephen Werner (He/Him)');
  await expect(page).toHaveURL('http://localhost:5173/');
});
