const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');

test.describe('Login Functionality', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigateToLogin();
  });

  test('TC001 - Successful login with valid credentials', async ({ page }) => {
    await loginPage.login('testuser', 'Password@123');
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test('TC002 - Failed login with invalid password', async ({ page }) => {
    await loginPage.login('testuser', 'wrongpassword');
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Invalid credentials');
  });

  test('TC003 - Failed login with empty username', async ({ page }) => {
    await loginPage.login('', 'Password@123');
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('TC004 - Failed login with empty password', async ({ page }) => {
    await loginPage.login('testuser', '');
    const isErrorDisplayed = await loginPage.isErrorDisplayed();
    expect(isErrorDisplayed).toBeTruthy();
  });

  test('TC005 - Remember me checkbox functionality', async ({ page }) => {
    await loginPage.checkRememberMe();
    await loginPage.login('testuser', 'Password@123');
    const isLoggedIn = await dashboardPage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test('TC006 - Forgot password link navigation', async ({ page }) => {
    await loginPage.clickForgotPassword();
    await expect(page).toHaveURL(/.*forgot/);
  });
});
