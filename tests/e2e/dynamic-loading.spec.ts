import { test, expect } from '../../src/fixtures/testFixtures';
import { DynamicLoadingMessages } from '../../src/data/testData';

/**
 * Dynamic Loading Tests
 * Tests for handling dynamically loaded content
 * 
 * @tags @regression @critical
 */
test.describe('Dynamic Loading Page @regression', () => {
  test('should display dynamic loading page correctly', async ({ dynamicLoadingPage }) => {
    await dynamicLoadingPage.navigate();
    
    const isLoaded = await dynamicLoadingPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await dynamicLoadingPage.getPageHeading();
    expect(heading).toContain('Dynamically Loaded Page Elements');
  });

  test('should navigate to Example 1', async ({ dynamicLoadingPage, page }) => {
    await dynamicLoadingPage.navigate();
    await dynamicLoadingPage.goToExample1();

    await expect(page).toHaveURL(/.*dynamic_loading\/1/);
  });

  test('should navigate to Example 2', async ({ dynamicLoadingPage, page }) => {
    await dynamicLoadingPage.navigate();
    await dynamicLoadingPage.goToExample2();

    await expect(page).toHaveURL(/.*dynamic_loading\/2/);
  });
});

test.describe('Dynamic Loading Example 1 - Hidden Element @critical', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dynamic_loading/1');
  });

  test('should display start button initially', async ({ dynamicLoadingExamplePage }) => {
    const isLoaded = await dynamicLoadingExamplePage.isLoaded();
    expect(isLoaded).toBe(true);
  });

  test('should show loading indicator after clicking start', async ({ dynamicLoadingExamplePage }) => {
    await dynamicLoadingExamplePage.clickStart();
    
    // Check if loading indicator appears
    const isLoading = await dynamicLoadingExamplePage.isLoading();
    expect(isLoading).toBe(true);
  });

  test('should display Hello World after loading completes', async ({ dynamicLoadingExamplePage }) => {
    const resultText = await dynamicLoadingExamplePage.triggerLoadingAndWait();
    
    expect(resultText).toBe(DynamicLoadingMessages.finishText);
  });
});

test.describe('Dynamic Loading Example 2 - Rendered After @critical', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dynamic_loading/2');
  });

  test('should display start button initially', async ({ dynamicLoadingExamplePage }) => {
    const isLoaded = await dynamicLoadingExamplePage.isLoaded();
    expect(isLoaded).toBe(true);
  });

  test('should display Hello World after loading completes', async ({ dynamicLoadingExamplePage }) => {
    const resultText = await dynamicLoadingExamplePage.triggerLoadingAndWait();
    
    expect(resultText).toBe(DynamicLoadingMessages.finishText);
  });

  test('should handle page heading correctly', async ({ dynamicLoadingExamplePage }) => {
    const heading = await dynamicLoadingExamplePage.getPageHeading();
    expect(heading).toContain('Dynamically Loaded Page Elements');
  });
});

