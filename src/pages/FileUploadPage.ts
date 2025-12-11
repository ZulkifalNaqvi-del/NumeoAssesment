import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import * as path from 'path';

/**
 * File Upload Page Object
 * URL: https://the-internet.herokuapp.com/upload
 */
export class FileUploadPage extends BasePage {
  protected readonly pageUrl = '/upload';
  protected readonly pageTitle = 'The Internet';

  // Locators
  private readonly pageHeading: Locator;
  private readonly fileInput: Locator;
  private readonly uploadButton: Locator;
  private readonly uploadedFilesText: Locator;
  private readonly dragDropArea: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h3');
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.locator('#file-submit');
    this.uploadedFilesText = page.locator('#uploaded-files');
    this.dragDropArea = page.locator('#drag-drop-upload');
  }

  /**
   * Get page heading
   */
  async getPageHeading(): Promise<string> {
    return this.getElementText(this.pageHeading);
  }

  /**
   * Upload a file by path
   */
  async uploadFile(filePath: string): Promise<void> {
    // If already absolute, use as-is; otherwise resolve
    const absolutePath = path.isAbsolute(filePath) ? filePath : path.resolve(filePath);
    await this.fileInput.setInputFiles(absolutePath);
    await this.uploadButton.click();
  }

  /**
   * Get uploaded file name
   */
  async getUploadedFileName(): Promise<string> {
    await this.waitForElement(this.uploadedFilesText);
    return this.getElementText(this.uploadedFilesText);
  }

  /**
   * Check if drag-drop area exists
   */
  async hasDragDropArea(): Promise<boolean> {
    return this.isElementVisible(this.dragDropArea);
  }

  /**
   * Check if page is loaded
   */
  async isLoaded(): Promise<boolean> {
    return this.isElementVisible(this.fileInput);
  }
}

