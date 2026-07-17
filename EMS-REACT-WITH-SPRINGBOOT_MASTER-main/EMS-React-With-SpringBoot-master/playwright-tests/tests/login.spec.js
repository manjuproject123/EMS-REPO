const { test, expect } = require('@playwright/test');

test.describe('Employee Management System Login', () => {
  test('user should login with valid credentials', async ({ page }) => {
    await page.goto('http://localhost:5173', {
      waitUntil: 'domcontentloaded',
    });

    // Email/username field
    const emailInput = page
      .locator(
        'input[type="email"], input[name="email"], input[name="username"], input[id*="email"], input[id*="username"]'
      )
      .first();

    // Password field
    const passwordInput = page.locator('input[type="password"]').first();

    // Login button
    const loginButton = page.getByRole('button', {
      name: /login|sign in/i,
    });

    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    await emailInput.fill('manjurayol026@gmail.com');
    await passwordInput.fill('root123');

    await loginButton.click();

    // Change this assertion according to the page shown after login.
    await expect(page).not.toHaveURL(/login/i);
  });
});