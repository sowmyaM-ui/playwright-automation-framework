const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const UserManagementPage = require('../pages/UserManagementPage');

test.describe('User Management - CRUD Operations', () => {
  let loginPage;
  let userPage;

  const testUser = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    role: 'admin'
  };

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    userPage = new UserManagementPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login('admin', 'Admin@123');
    await userPage.navigateToUserManagement();
  });

  test('TC012 - Create a new user', async ({ page }) => {
    const initialCount = await userPage.getUserCount();
    await userPage.createUser(testUser);
    const successMsg = await userPage.getSuccessMessage();
    expect(successMsg).toContain('created successfully');
  });

  test('TC013 - Search for existing user', async ({ page }) => {
    await userPage.searchUser('John');
    const userCount = await userPage.getUserCount();
    expect(userCount).toBeGreaterThan(0);
  });

  test('TC014 - Delete a user', async ({ page }) => {
    const initialCount = await userPage.getUserCount();
    await userPage.deleteUser(0);
    const newCount = await userPage.getUserCount();
    expect(newCount).toBe(initialCount - 1);
  });

  test('TC015 - Validate required fields', async ({ page }) => {
    await userPage.clickAddUser();
    await userPage.saveUser();
    // Verify form validation errors are shown
    const errorVisible = await page.isVisible('.field-error');
    expect(errorVisible).toBeTruthy();
  });

  test('TC016 - Role-based access control validation', async ({ page }) => {
    await userPage.createUser({ ...testUser, role: 'viewer' });
    await userPage.searchUser(testUser.email);
    const roleText = await page.textContent('.user-role-cell');
    expect(roleText).toContain('viewer');
  });
});
