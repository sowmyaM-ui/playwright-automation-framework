const BasePage = require('./BasePage');

/**
 * LoginPage - Page Object for the Login page.
 * Encapsulates all login page interactions.
 */
class LoginPage extends BasePage {
  constructor(page) {
    super(page);

    // Locators
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.loginButton = 'button[type="submit"]';
    this.errorMessage = '.error-message';
    this.forgotPasswordLink = 'a[href*="forgot"]';
    this.rememberMeCheckbox = '#remember-me';
  }

  async navigateToLogin() {
    await this.navigate('/login');
    await this.waitForPageLoad();
  }

  async enterUsername(username) {
    await this.fillInput(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.fillInput(this.passwordInput, password);
  }

  async clickLogin() {
    await this.clickElement(this.loginButton);
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
    await this.waitForPageLoad();
  }

  async getErrorMessage() {
    return await this.getText(this.errorMessage);
  }

  async isErrorDisplayed() {
    return await this.isVisible(this.errorMessage);
  }

  async clickForgotPassword() {
    await this.clickElement(this.forgotPasswordLink);
  }

  async checkRememberMe() {
    await this.clickElement(this.rememberMeCheckbox);
  }
}

module.exports = LoginPage;
