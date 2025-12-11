import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Secure Area Page Object - Page after successful login
 * URL: https://the-internet.herokuapp.com/secure
 */
export class SecureAreaPage extends BasePage {
  protected readonly pageUrl = '/secure';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly flashMessage: Locator;
  private readonly logoutButton: Locator;
  private readonly pageHeading: Locator;
  private readonly subHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.locator('a.button[href="/logout"]');
    this.pageHeading = page.locator('h2');
    this.subHeading = page.locator('h4.subheader');
  }

  /**
   * Get flash message text
   */
  async getFlashMessage(): Promise<string> {
    await this.waitForElement(this.flashMessage);
    return this.getElementText(this.flashMessage);
  }

  /**
   * Click logout button
   */
  async logout(): Promise<void> {
    await this.logoutButton.click();
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Get sub-heading text
   */
  async getSubHeading(): Promise<string> {
    return this.getElementText(this.subHeading);
  }

  /**
   * Check if secure area is loaded (user is logged in)
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.logoutButton);
  }

  /**
   * Check if login was successful
   */
  async isLoginSuccessful(): Promise<boolean> {
    const message = await this.getFlashMessage();
    return message.includes('You logged into a secure area!');
  }
}

