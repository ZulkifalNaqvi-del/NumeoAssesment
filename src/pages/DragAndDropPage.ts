import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Drag and Drop Page Object
 * URL: https://the-internet.herokuapp.com/drag_and_drop
 */
export class DragAndDropPage extends BasePage {
  protected readonly pageUrl = '/drag_and_drop';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly columnA: Locator;
  private readonly columnB: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3');
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Get Column A header text
   */
  async getColumnAText(): Promise<string> {
    return this.getElementText(this.columnA.locator('header'));
  }

  /**
   * Get Column B header text
   */
  async getColumnBText(): Promise<string> {
    return this.getElementText(this.columnB.locator('header'));
  }

  /**
   * Drag Column A to Column B
   */
  async dragAToB(): Promise<void> {
    await this.columnA.dragTo(this.columnB);
  }

  /**
   * Drag Column B to Column A
   */
  async dragBToA(): Promise<void> {
    await this.columnB.dragTo(this.columnA);
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.columnA);
  }
}

