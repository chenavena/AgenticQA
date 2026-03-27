import { test, expect } from '@playwright/test';
import CheckboxesPage from '../pages/checkboxes.page.js';

test.describe('Checkboxes Feature', () => {

    test('TC-003: Verify Checkboxes Page Renders Correctly', async ({ page }) => {
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.goto();
        await expect(checkboxesPage.checkbox1).toBeVisible();
        await expect(checkboxesPage.checkbox2).toBeVisible();
        await expect(page.getByText('checkbox 1')).toBeVisible(); // Assuming label text
        await expect(page.getByText('checkbox 2')).toBeVisible(); // Assuming label text
    });

    test('TC-004: Verify Checkbox State Toggles On Click', async ({ page }) => {
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.goto();
        await expect(checkboxesPage.checkbox1).not.toBeChecked();
        await checkboxesPage.clickCheckbox(1);
        await expect(checkboxesPage.checkbox1).toBeChecked();
        await checkboxesPage.clickCheckbox(1);
        await expect(checkboxesPage.checkbox1).not.toBeChecked();
    });

});