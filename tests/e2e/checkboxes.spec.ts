import { test, expect } from '../../src/fixtures/testFixtures';

/**
 * Checkboxes Tests
 * Tests for checkbox interaction functionality
 * 
 * @tags @regression
 */
test.describe('Checkboxes Page @regression', () => {
  test.beforeEach(async ({ checkboxesPage }) => {
    await checkboxesPage.navigate();
  });

  test('should display checkboxes page correctly', async ({ checkboxesPage }) => {
    const isLoaded = await checkboxesPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await checkboxesPage.getPageHeading();
    expect(heading).toBe('Checkboxes');
  });

  test('should have two checkboxes', async ({ checkboxesPage }) => {
    const count = await checkboxesPage.getCheckboxCount();
    expect(count).toBe(2);
  });

  test('should have correct initial checkbox states', async ({ checkboxesPage }) => {
    // By default, first checkbox is unchecked, second is checked
    const firstChecked = await checkboxesPage.isCheckboxChecked(0);
    const secondChecked = await checkboxesPage.isCheckboxChecked(1);

    expect(firstChecked).toBe(false);
    expect(secondChecked).toBe(true);
  });

  test('should toggle first checkbox', async ({ checkboxesPage }) => {
    const initialState = await checkboxesPage.isCheckboxChecked(0);
    await checkboxesPage.toggleCheckbox(0);
    const newState = await checkboxesPage.isCheckboxChecked(0);

    expect(newState).toBe(!initialState);
  });

  test('should toggle second checkbox', async ({ checkboxesPage }) => {
    const initialState = await checkboxesPage.isCheckboxChecked(1);
    await checkboxesPage.toggleCheckbox(1);
    const newState = await checkboxesPage.isCheckboxChecked(1);

    expect(newState).toBe(!initialState);
  });

  test('should check an unchecked checkbox', async ({ checkboxesPage }) => {
    // First checkbox is unchecked by default
    await checkboxesPage.checkCheckbox(0);
    const isChecked = await checkboxesPage.isCheckboxChecked(0);

    expect(isChecked).toBe(true);
  });

  test('should uncheck a checked checkbox', async ({ checkboxesPage }) => {
    // Second checkbox is checked by default
    await checkboxesPage.uncheckCheckbox(1);
    const isChecked = await checkboxesPage.isCheckboxChecked(1);

    expect(isChecked).toBe(false);
  });

  test('should handle multiple toggles', async ({ checkboxesPage }) => {
    // Toggle first checkbox twice - should return to original state
    const initialState = await checkboxesPage.isCheckboxChecked(0);
    await checkboxesPage.toggleCheckbox(0);
    await checkboxesPage.toggleCheckbox(0);
    const finalState = await checkboxesPage.isCheckboxChecked(0);

    expect(finalState).toBe(initialState);
  });
});

