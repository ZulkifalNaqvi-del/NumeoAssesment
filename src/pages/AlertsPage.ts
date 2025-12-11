import { Page, Locator, Dialog } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * JavaScript Alerts Page Object
 * URL: https://the-internet.herokuapp.com/javascript_alerts
 */
export class AlertsPage extends BasePage {
  protected readonly pageUrl = '/javascript_alerts';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly jsAlertButton: Locator;
  private readonly jsConfirmButton: Locator;
  private readonly jsPromptButton: Locator;
  private readonly resultText: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3');
    this.jsAlertButton = page.locator('button[onclick="jsAlert()"]');
    this.jsConfirmButton = page.locator('button[onclick="jsConfirm()"]');
    this.jsPromptButton = page.locator('button[onclick="jsPrompt()"]');
    this.resultText = page.locator('#result');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Handle dialog with specified action
   */
  private setupDialogHandler(action: 'accept' | 'dismiss', promptText?: string): void {
    this.page.once('dialog', async (dialog: Dialog) => {
      if (action === 'accept') {
        await dialog.accept(promptText);
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Trigger JS Alert and accept it
   */
  async triggerAndAcceptAlert(): Promise<void> {
    this.setupDialogHandler('accept');
    await this.jsAlertButton.click();
  }

  /**
   * Trigger JS Confirm and accept it
   */
  async triggerAndAcceptConfirm(): Promise<void> {
    this.setupDialogHandler('accept');
    await this.jsConfirmButton.click();
  }

  /**
   * Trigger JS Confirm and dismiss it
   */
  async triggerAndDismissConfirm(): Promise<void> {
    this.setupDialogHandler('dismiss');
    await this.jsConfirmButton.click();
  }

  /**
   * Trigger JS Prompt, enter text and accept
   */
  async triggerPromptAndEnterText(text: string): Promise<void> {
    this.setupDialogHandler('accept', text);
    await this.jsPromptButton.click();
  }

  /**
   * Trigger JS Prompt and dismiss it
   */
  async triggerAndDismissPrompt(): Promise<void> {
    this.setupDialogHandler('dismiss');
    await this.jsPromptButton.click();
  }

  /**
   * Get result text
   */
  async getResultText(): Promise<string> {
    return this.getElementText(this.resultText);
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.jsAlertButton);
  }
}

