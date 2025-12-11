import { test, expect } from '../../src/fixtures/testFixtures';
import { DragAndDropLabels } from '../../src/data/testData';

/**
 * Drag and Drop Tests
 * Tests for drag and drop functionality
 * 
 * @tags @regression
 */
test.describe('Drag and Drop Page @regression', () => {
  test.beforeEach(async ({ dragAndDropPage }) => {
    await dragAndDropPage.navigate();
  });

  test('should display drag and drop page correctly', async ({ dragAndDropPage }) => {
    const isLoaded = await dragAndDropPage.isLoaded();
    expect(isLoaded).toBe(true);

    const heading = await dragAndDropPage.getPageHeading();
    expect(heading).toBe('Drag and Drop');
  });

  test('should have correct initial column labels', async ({ dragAndDropPage }) => {
    const columnAText = await dragAndDropPage.getColumnAText();
    const columnBText = await dragAndDropPage.getColumnBText();

    expect(columnAText).toBe(DragAndDropLabels.columnA);
    expect(columnBText).toBe(DragAndDropLabels.columnB);
  });

  test('should swap columns when dragging A to B', async ({ dragAndDropPage }) => {
    // Get initial state
    const initialColumnA = await dragAndDropPage.getColumnAText();
    const initialColumnB = await dragAndDropPage.getColumnBText();

    expect(initialColumnA).toBe(DragAndDropLabels.columnA);
    expect(initialColumnB).toBe(DragAndDropLabels.columnB);

    // Perform drag and drop
    await dragAndDropPage.dragAToB();

    // Verify columns are swapped
    const finalColumnA = await dragAndDropPage.getColumnAText();
    const finalColumnB = await dragAndDropPage.getColumnBText();

    expect(finalColumnA).toBe(DragAndDropLabels.columnB);
    expect(finalColumnB).toBe(DragAndDropLabels.columnA);
  });

  test('should swap columns when dragging B to A', async ({ dragAndDropPage }) => {
    // Get initial state
    const initialColumnA = await dragAndDropPage.getColumnAText();
    const initialColumnB = await dragAndDropPage.getColumnBText();

    expect(initialColumnA).toBe(DragAndDropLabels.columnA);
    expect(initialColumnB).toBe(DragAndDropLabels.columnB);

    // Perform drag and drop
    await dragAndDropPage.dragBToA();

    // Verify columns are swapped
    const finalColumnA = await dragAndDropPage.getColumnAText();
    const finalColumnB = await dragAndDropPage.getColumnBText();

    expect(finalColumnA).toBe(DragAndDropLabels.columnB);
    expect(finalColumnB).toBe(DragAndDropLabels.columnA);
  });

  test('should return to original state after two swaps', async ({ dragAndDropPage }) => {
    // First swap
    await dragAndDropPage.dragAToB();
    
    // Second swap
    await dragAndDropPage.dragAToB();

    // Verify back to original state
    const columnAText = await dragAndDropPage.getColumnAText();
    const columnBText = await dragAndDropPage.getColumnBText();

    expect(columnAText).toBe(DragAndDropLabels.columnA);
    expect(columnBText).toBe(DragAndDropLabels.columnB);
  });
});

