import { test, expect } from '@playwright/test';
import DragAndDropPage from '../pages/dragAndDrop.page.js';

test.describe('Drag and Drop Feature', () => {

    test('TC-022: Verify Drag and Drop Example Rendering', async ({ page }) => {
        const dragAndDropPage = new DragAndDropPage(page);
        await dragAndDropPage.goto();
        await expect(dragAndDropPage.heading).toBeVisible();
        await expect(dragAndDropPage.heading).toHaveText('Drag and Drop');
        await expect(dragAndDropPage.columnA).toBeVisible();
        await expect(dragAndDropPage.columnB).toBeVisible();
    });

    // Additional tests for drag and drop require actual drag actions
    // which are more complex to implement without specific data-testid or strong selectors.
    // The current spec only requires rendering check.
    // A simple drag test might look like this:
    // test('Perform drag and drop A to B', async ({ page }) => {
    //     const dragAndDropPage = new DragAndDropPage(page);
    //     await dragAndDropPage.goto();
    //     await expect(dragAndDropPage.columnA).toHaveText('A');
    //     await expect(dragAndDropPage.columnB).toHaveText('B');
    //     await dragAndDropPage.dragAtoB();
    //     await expect(dragAndDropPage.columnA).toHaveText('B');
    //     await expect(dragAndDropPage.columnB).toHaveText('A');
    // });

});