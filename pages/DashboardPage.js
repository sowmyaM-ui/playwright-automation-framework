const BasePage = require('./BasePage');

/**
 * DashboardPage - Page Object for the Dashboard page.
 * Handles all dashboard interactions after login.
 */
class DashboardPage extends BasePage {
  constructor(page) {
    super(page);

    // Locators
    this.welcomeMessage = '.welcome-message';
    this.navigationMenu = '.nav-menu';
    this.userProfileIcon = '.user-profile-icon';
    this.logoutButton = '#logout';
    this.notificationBell = '.notification-bell';
    this.notificationCount = '.notification-count';
    this.searchInput = '#search';
    this.widgetContainer = '.widget-container';
  }

  async getWelcomeMessage() {
    return await this.getText(this.welcomeMessage);
  }

  async isUserLoggedIn() {
    return await this.isVisible(this.userProfileIcon);
  }

  async clickUserProfile() {
    await this.clickElement(this.userProfileIcon);
  }

  async logout() {
    await this.clickUserProfile();
    await this.clickElement(this.logoutButton);
    await this.waitForPageLoad();
  }

  async getNotificationCount() {
    const countText = await this.getText(this.notificationCount);
    return parseInt(countText, 10);
  }

  async clickNotificationBell() {
    await this.clickElement(this.notificationBell);
  }

  async searchFor(query) {
    await this.fillInput(this.searchInput, query);
    await this.page.keyboard.press('Enter');
    await this.waitForPageLoad();
  }

  async isWidgetVisible(widgetName) {
    const widget = this.page.locator(`.widget[data-name="${widgetName}"]`);
    return await widget.isVisible();
  }
}

module.exports = DashboardPage;
