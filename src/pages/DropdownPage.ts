import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Dropdown Page Object
 * URL: https://the-internet.herokuapp.com/dropdown
 */
export class DropdownPage extends BasePage {
  protected readonly pageUrl = '/dropdown';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly dropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3');
    this.dropdown = page.locator('#dropdown');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Select option by value
   */
  async selectByValue(value: string): Promise<void> {
    await this.dropdown.selectOption({ value });
  }

  /**
   * Select option by visible text
   */
  async selectByText(text: string): Promise<void> {
    await this.dropdown.selectOption({ label: text });
  }

  /**
   * Select option by index
   */
  async selectByIndex(index: number): Promise<void> {
    await this.dropdown.selectOption({ index });
  }

  /**
   * Get currently selected option text
   */
  async getSelectedOptionText(): Promise<string> {
    const selectedOption = this.dropdown.locator('option:checked');
    return this.getElementText(selectedOption);
  }

  /**
   * Get all available options
   */
  async getAllOptions(): Promise<string[]> {
    const options = this.dropdown.locator('option');
    const count = await options.count();
    const texts: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await options.nth(i).textContent();
      if (text) texts.push(text.trim());
    }
    return texts;
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.dropdown);
  }
}

