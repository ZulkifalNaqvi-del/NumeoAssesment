import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Checkboxes Page Object
 * URL: https://the-internet.herokuapp.com/checkboxes
 */
export class CheckboxesPage extends BasePage {
  protected readonly pageUrl = '/checkboxes';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly checkboxes: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3');
    this.checkboxes = page.locator('#checkboxes input[type="checkbox"]');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Get checkbox by index (0-based)
   */
  getCheckbox(index: number): Locator {
    return this.checkboxes.nth(index);
  }

  /**
   * Check if checkbox is checked
   */
  async isCheckboxChecked(index: number): Promise<boolean> {
    return this.getCheckbox(index).isChecked();
  }

  /**
   * Toggle checkbox
   */
  async toggleCheckbox(index: number): Promise<void> {
    await this.getCheckbox(index).click();
  }

  /**
   * Check a checkbox (only if not already checked)
   */
  async checkCheckbox(index: number): Promise<void> {
    const isChecked = await this.isCheckboxChecked(index);
    if (!isChecked) {
      await this.toggleCheckbox(index);
    }
  }

  /**
   * Uncheck a checkbox (only if checked)
   */
  async uncheckCheckbox(index: number): Promise<void> {
    const isChecked = await this.isCheckboxChecked(index);
    if (isChecked) {
      await this.toggleCheckbox(index);
    }
  }

  /**
   * Get total number of checkboxes
   */
  async getCheckboxCount(): Promise<number> {
    return this.checkboxes.count();
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.checkboxes.first());
  }
}

