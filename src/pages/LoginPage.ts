import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Login Page Object - Form Authentication
 * URL: https://the-internet.herokuapp.com/login
 */
export class LoginPage extends BasePage {
  protected readonly pageUrl = '/login';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly flashMessage: Locator;
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.flashMessage = page.locator('#flash');
    this.pageHeading = page.locator('h2');
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    await this.clearAndType(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    await this.clearAndType(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Perform complete login action
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  /**
   * Get flash message text
   */
  async getFlashMessage(): Promise<string> {
    await this.waitForElement(this.flashMessage);
    return this.getElementText(this.flashMessage);
  }

  /**
   * Check if flash message contains text
   */
  async flashMessageContains(text: string): Promise<boolean> {
    const message = await this.getFlashMessage();
    return message.includes(text);
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Check if login page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.usernameInput);
  }
}

