import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Home Page Object - represents the main landing page
 * URL: https://the-internet.herokuapp.com/
 */
export class HomePage extends BasePage {
  protected readonly pageUrl = '/';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly heading: Locator;
  private readonly subHeading: Locator;
  private readonly availableExamples: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1.heading');
    this.subHeading = page.locator('h2');
    this.availableExamples = page.locator('#content ul li a');
  }

  /**
   * Get the main heading text
   */
  async getHeadingText(): Promise<string> {
    return this.getElementText(this.heading);
  }

  /**
   * Get the sub-heading text
   */
  async getSubHeadingText(): Promise<string> {
    return this.getElementText(this.subHeading);
  }

  /**
   * Get all available example links
   */
  async getAvailableExamples(): Promise<string[]> {
    const examples: string[] = [];
    const count = await this.availableExamples.count();
    for (let i = 0; i < count; i++) {
      const text = await this.availableExamples.nth(i).textContent();
      if (text) examples.push(text.trim());
    }
    return examples;
  }

  /**
   * Navigate to a specific example by link text
   */
  async navigateToExample(linkText: string): Promise<void> {
    await this.page.getByRole('link', { name: linkText, exact: true }).click();
  }

  /**
   * Check if the home page is loaded correctly
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.heading);
  }
}

