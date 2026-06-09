const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

test.describe('Dashboard Functionality', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login('testuser', 'Password@123');
  });

  test('TC007 - Verify dashboard welcome message', async ({ page }) => {
    const welcomeMsg = await dashboardPage.getWelcomeMessage();
    expect(welcomeMsg).toContain('Welcome');
  });

  test('TC008 - Verify notification bell is visible', async ({ page }) => {
    const bellVisible = await dashboardPage.page.isVisible('.notification-bell');
    expect(bellVisible).toBeTruthy();
  });

  test('TC009 - Search functionality on dashboard', async ({ page }) => {
    await dashboardPage.searchFor('test widget');
    await expect(page).toHaveURL(/.*search/);
  });

  test('TC010 - User logout from dashboard', async ({ page }) => {
    await dashboardPage.logout();
    await expect(page).toHaveURL(/.*login/);
  });

  test('TC011 - Verify dashboard widgets are loaded', async ({ page }) => {
    const widgetContainer = page.locator('.widget-container');
    await expect(widgetContainer).toBeVisible();
  });
});
