import { test, expect } from '@playwright/test';
import AddRemoveElementsPage from '../pages/addRemoveElements.page.js';

test.describe('Add/Remove Elements Feature', () => {

    test('TC-031: Verify Add Element Button Rendering', async ({ page }) => {
        const addRemovePage = new AddRemoveElementsPage(page);
        await addRemovePage.goto();
        await expect(addRemovePage.heading).toBeVisible();
        await expect(addRemovePage.heading).toHaveText('Add/Remove Elements');
        await expect(addRemovePage.addElementButton).toBeVisible();
        await expect(addRemovePage.addElementButton).toHaveText('Add Element');
    });

    test('TC-032: Verify Add Element Action', async ({ page }) => {
        const addRemovePage = new AddRemoveElementsPage(page);
        await addRemovePage.goto();
        await expect(addRemovePage.deleteButtons).toHaveCount(0);
        await addRemovePage.clickAddElement();
        await expect(addRemovePage.deleteButtons).toHaveCount(1);
        await addRemovePage.clickAddElement();
        await expect(addRemovePage.deleteButtons).toHaveCount(2);
        await expect(addRemovePage.deleteButtons.first()).toHaveText('Delete');
    });

    test('TC-033: Verify Remove Added Elements', async ({ page }) => {
        const addRemovePage = new AddRemoveElementsPage(page);
        await addRemovePage.goto();
        await addRemovePage.clickAddElement(); // Add one element
        await expect(addRemovePage.deleteButtons).toHaveCount(1);
        await addRemovePage.clickDeleteButton(0); // Click the first (and only) delete button
        await expect(addRemovePage.deleteButtons).toHaveCount(0);
        await expect(addRemovePage.deleteButtons).not.toBeVisible();
    });

});