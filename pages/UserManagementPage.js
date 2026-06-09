const BasePage = require('./BasePage');

/**
 * UserManagementPage - Page Object for User Management module.
 * Handles CRUD operations for user administration.
 */
class UserManagementPage extends BasePage {
  constructor(page) {
    super(page);

    // Locators
    this.addUserButton = '#add-user-btn';
    this.userTable = '.user-table';
    this.userRows = '.user-table tbody tr';
    this.firstNameInput = '#first-name';
    this.lastNameInput = '#last-name';
    this.emailInput = '#email';
    this.roleDropdown = '#role-select';
    this.saveButton = '#save-user';
    this.deleteButton = '.delete-user-btn';
    this.confirmDeleteButton = '#confirm-delete';
    this.successMessage = '.success-toast';
    this.searchUserInput = '#search-users';
  }

  async navigateToUserManagement() {
    await this.navigate('/admin/users');
    await this.waitForPageLoad();
  }

  async clickAddUser() {
    await this.clickElement(this.addUserButton);
  }

  async fillUserForm(userData) {
    await this.fillInput(this.firstNameInput, userData.firstName);
    await this.fillInput(this.lastNameInput, userData.lastName);
    await this.fillInput(this.emailInput, userData.email);
    await this.page.selectOption(this.roleDropdown, userData.role);
  }

  async saveUser() {
    await this.clickElement(this.saveButton);
    await this.waitForPageLoad();
  }

  async createUser(userData) {
    await this.clickAddUser();
    await this.fillUserForm(userData);
    await this.saveUser();
  }

  async getUserCount() {
    const rows = this.page.locator(this.userRows);
    return await rows.count();
  }

  async searchUser(query) {
    await this.fillInput(this.searchUserInput, query);
    await this.page.waitForTimeout(1000); // Wait for filter
  }

  async deleteUser(index = 0) {
    const deleteButtons = this.page.locator(this.deleteButton);
    await deleteButtons.nth(index).click();
    await this.clickElement(this.confirmDeleteButton);
    await this.waitForPageLoad();
  }

  async getSuccessMessage() {
    return await this.getText(this.successMessage);
  }
}

module.exports = UserManagementPage;
