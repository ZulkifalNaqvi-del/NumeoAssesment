import { test, expect } from '../../src/fixtures/testFixtures';
import { AlertMessages } from '../../src/data/testData';

/**
 * JavaScript Alerts Tests
 * Tests for handling browser dialogs (alert, confirm, prompt)
 * 
 * @tags @regression
 */
test.describe('JavaScript Alerts Page @regression', () => {
  test.beforeEach(async ({ alertsPage }) => {
    await alertsPage.navigate();
  });

  test('should display alerts page correctly', async ({ alertsPage }) => {
    const isLoaded = await alertsPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await alertsPage.getPageHeading();
    expect(heading).toBe('JavaScript Alerts');
  });

  test('should handle JS Alert', async ({ alertsPage }) => {
    await alertsPage.triggerAndAcceptAlert();
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.alertResult);
  });

  test('should handle JS Confirm - Accept', async ({ alertsPage }) => {
    await alertsPage.triggerAndAcceptConfirm();
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.confirmAcceptResult);
  });

  test('should handle JS Confirm - Dismiss', async ({ alertsPage }) => {
    await alertsPage.triggerAndDismissConfirm();
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.confirmDismissResult);
  });

  test('should handle JS Prompt - Enter text and accept', async ({ alertsPage }) => {
    const testText = 'Hello Playwright!';
    await alertsPage.triggerPromptAndEnterText(testText);
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.promptResult(testText));
  });

  test('should handle JS Prompt - Dismiss', async ({ alertsPage }) => {
    await alertsPage.triggerAndDismissPrompt();
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.promptCancelResult);
  });

  test('should handle JS Prompt with empty text', async ({ alertsPage }) => {
    await alertsPage.triggerPromptAndEnterText('');
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.promptResult(''));
  });

  test('should handle JS Prompt with special characters', async ({ alertsPage }) => {
    const specialText = '!@#$%^&*()_+{}[]';
    await alertsPage.triggerPromptAndEnterText(specialText);
    
    const resultText = await alertsPage.getResultText();
    expect(resultText).toBe(AlertMessages.promptResult(specialText));
  });
});

