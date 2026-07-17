const { test, expect } = require('@playwright/test');

test('Employee Management System should open', async ({ page }) => {
  // Open the React application.
  await page.goto('/');

  // Verify the URL.
  await expect(page).toHaveURL(/localhost:5173/);

  // Verify that some important page content is visible.
  await expect(
    page.getByText(/employee|login|sign in|management/i).first()
  ).toBeVisible();
});