import { test, expect } from '../../src/fixtures/testFixtures';
import { DropdownOptions } from '../../src/data/testData';

/**
 * Dropdown Tests
 * Tests for dropdown/select element functionality
 * 
 * @tags @regression
 */
test.describe('Dropdown Page @regression', () => {
  test.beforeEach(async ({ dropdownPage }) => {
    await dropdownPage.navigate();
  });

  test('should display dropdown page correctly', async ({ dropdownPage }) => {
    const isLoaded = await dropdownPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await dropdownPage.getPageHeading();
    expect(heading).toBe('Dropdown List');
  });

  test('should have default placeholder option selected', async ({ dropdownPage }) => {
    const selectedText = await dropdownPage.getSelectedOptionText();
    expect(selectedText).toBe(DropdownOptions.defaultText);
  });

  test('should have correct options available', async ({ dropdownPage }) => {
    const options = await dropdownPage.getAllOptions();
    
    expect(options).toContain(DropdownOptions.defaultText);
    expect(options).toContain(DropdownOptions.option1.text);
    expect(options).toContain(DropdownOptions.option2.text);
  });

  test('should select Option 1 by value', async ({ dropdownPage }) => {
    await dropdownPage.selectByValue(DropdownOptions.option1.value);
    const selectedText = await dropdownPage.getSelectedOptionText();

    expect(selectedText).toBe(DropdownOptions.option1.text);
  });

  test('should select Option 2 by value', async ({ dropdownPage }) => {
    await dropdownPage.selectByValue(DropdownOptions.option2.value);
    const selectedText = await dropdownPage.getSelectedOptionText();

    expect(selectedText).toBe(DropdownOptions.option2.text);
  });

  test('should select Option 1 by visible text', async ({ dropdownPage }) => {
    await dropdownPage.selectByText(DropdownOptions.option1.text);
    const selectedText = await dropdownPage.getSelectedOptionText();

    expect(selectedText).toBe(DropdownOptions.option1.text);
  });

  test('should select Option 2 by visible text', async ({ dropdownPage }) => {
    await dropdownPage.selectByText(DropdownOptions.option2.text);
    const selectedText = await dropdownPage.getSelectedOptionText();

    expect(selectedText).toBe(DropdownOptions.option2.text);
  });

  test('should select option by index', async ({ dropdownPage }) => {
    // Index 1 = Option 1, Index 2 = Option 2
    await dropdownPage.selectByIndex(1);
    const selectedText = await dropdownPage.getSelectedOptionText();

    expect(selectedText).toBe(DropdownOptions.option1.text);
  });

  test('should change selection from Option 1 to Option 2', async ({ dropdownPage }) => {
    // Select Option 1 first
    await dropdownPage.selectByValue(DropdownOptions.option1.value);
    let selectedText = await dropdownPage.getSelectedOptionText();
    expect(selectedText).toBe(DropdownOptions.option1.text);

    // Change to Option 2
    await dropdownPage.selectByValue(DropdownOptions.option2.value);
    selectedText = await dropdownPage.getSelectedOptionText();
    expect(selectedText).toBe(DropdownOptions.option2.text);
  });
});

