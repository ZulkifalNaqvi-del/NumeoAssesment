import { test, expect } from '../../src/fixtures/testFixtures';

/**
 * Home Page Tests
 * Tests for the main landing page functionality
 * 
 * @tags @smoke @regression
 */
test.describe('Home Page @smoke', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.navigate();
  });

  test('should display the main heading', async ({ homePage }) => {
    const heading = await homePage.getHeadingText();
    expect(heading).toBe('Welcome to the-internet');
  });

  test('should display sub-heading with available examples', async ({ homePage }) => {
    const subHeading = await homePage.getSubHeadingText();
    expect(subHeading).toBe('Available Examples');
  });

  test('should have multiple example links available', async ({ homePage }) => {
    const examples = await homePage.getAvailableExamples();
    expect(examples.length).toBeGreaterThan(10);
  });

  test('should navigate to Form Authentication page', async ({ homePage, page }) => {
    await homePage.navigateToExample('Form Authentication');
    await expect(page).toHaveURL(/.*login/);
  });

  test('should navigate to Checkboxes page', async ({ homePage, page }) => {
    await homePage.navigateToExample('Checkboxes');
    await expect(page).toHaveURL(/.*checkboxes/);
  });

  test('should navigate to Dropdown page', async ({ homePage, page }) => {
    await homePage.navigateToExample('Dropdown');
    await expect(page).toHaveURL(/.*dropdown/);
  });

  test('should be fully loaded', async ({ homePage }) => {
    const isLoaded = await homePage.isLoaded();
    expect(isLoaded).toBe(true);
  });
});

