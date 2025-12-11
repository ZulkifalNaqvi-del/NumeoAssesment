import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Dynamic Loading Page Object
 * URL: https://the-internet.herokuapp.com/dynamic_loading
 */
export class DynamicLoadingPage extends BasePage {
  protected readonly pageUrl = '/dynamic_loading';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly example1Link: Locator;
  private readonly example2Link: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3').first();
    this.example1Link = page.locator('a[href="/dynamic_loading/1"]');
    this.example2Link = page.locator('a[href="/dynamic_loading/2"]');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Navigate to Example 1 (Element on page that is hidden)
   */
  async goToExample1(): Promise<void> {
    await this.example1Link.click();
  }

  /**
   * Navigate to Example 2 (Element rendered after the fact)
   */
  async goToExample2(): Promise<void> {
    await this.example2Link.click();
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.pageHeading);
  }
}

/**
 * Dynamic Loading Example Page Object
 * Handles both Example 1 and Example 2
 */
export class DynamicLoadingExamplePage extends BasePage {
  protected readonly pageUrl = '/dynamic_loading/1';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly startButton: Locator;
  private readonly loadingIndicator: Locator;
  private readonly finishText: Locator;
  private readonly pageHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.locator('#start button');
    this.loadingIndicator = page.locator('#loading');
    this.finishText = page.locator('#finish h4');
    this.pageHeading = page.locator('h3').first();
  }

  /**
   * Click start button
   */
  async clickStart(): Promise<void> {
    await this.startButton.click();
  }

  /**
   * Wait for loading to complete
   */
  async waitForLoadingComplete(): Promise<void> {
    await this.loadingIndicator.waitFor({ state: 'hidden' });
  }

  /**
   * Get the finish text after loading
   */
  async getFinishText(): Promise<string> {
    await this.waitForElement(this.finishText);
    return this.getElementText(this.finishText);
  }

  /**
   * Complete flow: click start and wait for result
   */
  async triggerLoadingAndWait(): Promise<string> {
    await this.clickStart();
    await this.waitForLoadingComplete();
    return this.getFinishText();
  }

  /**
   * Check if loading indicator is visible
   */
  async isLoading(): Promise<boolean> {
    return this.isElementVisible(this.loadingIndicator);
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.startButton);
  }
}

