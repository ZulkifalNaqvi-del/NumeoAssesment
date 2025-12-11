import { test, expect } from '../../src/fixtures/testFixtures';
import * as fs from 'fs';
import * as path from 'path';

/**
 * File Upload Tests
 * Tests for file upload functionality
 * 
 * @tags @regression
 */
test.describe('File Upload Page @regression', () => {
  const testDir = path.resolve(__dirname, '../../test-files');
  const testFilePath = path.join(testDir, 'sample.txt');
  const testFileName = 'sample.txt';

  test.beforeAll(async () => {
    // Create test file directory and sample file
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }
    fs.writeFileSync(testFilePath, 'This is a sample test file for upload testing.');
  });

  test.afterAll(async () => {
    // Cleanup test files
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  test.beforeEach(async ({ fileUploadPage }) => {
    await fileUploadPage.navigate();
  });

  test('should display file upload page correctly', async ({ fileUploadPage }) => {
    const isLoaded = await fileUploadPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await fileUploadPage.getPageHeading();
    expect(heading).toBe('File Uploader');
  });

  test('should have drag and drop area', async ({ fileUploadPage }) => {
    const hasDragDrop = await fileUploadPage.hasDragDropArea();
    expect(hasDragDrop).toBe(true);
  });

  test('should upload a file successfully', async ({ fileUploadPage }) => {
    // Ensure file exists before upload
    if (!fs.existsSync(testFilePath)) {
      fs.mkdirSync(testDir, { recursive: true });
      fs.writeFileSync(testFilePath, 'This is a sample test file for upload testing.');
    }
    
    await fileUploadPage.uploadFile(testFilePath);
    
    const uploadedFileName = await fileUploadPage.getUploadedFileName();
    expect(uploadedFileName.trim()).toBe(testFileName);
  });
});
