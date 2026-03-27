import { test, expect } from '@playwright/test';
import DropdownPage from '../pages/dropdown.page.js';

test.describe('Dropdown List Feature', () => {

    test('TC-009: Verify Dropdown List Rendering', async ({ page }) => {
        const dropdownPage = new DropdownPage(page);
        await dropdownPage.goto();
        await expect(dropdownPage.dropdownHeading).toBeVisible();
        await expect(dropdownPage.dropdown).toBeVisible();
        await expect(dropdownPage.dropdown).toHaveValue('0'); // Default "Please select an option" often has value "0" or empty
        await expect(dropdownPage.dropdown.locator('option', { hasText: 'Option 1' })).toBeVisible();
        await expect(dropdownPage.dropdown.locator('option', { hasText: 'Option 2' })).toBeVisible();
    });

    test('TC-010: Verify Dropdown Option Selection', async ({ page }) => {
        const dropdownPage = new DropdownPage(page);
        await dropdownPage.goto();
        await dropdownPage.selectOption('Option 1');
        await expect(dropdownPage.dropdown).toHaveValue('1');
        await expect(dropdownPage.dropdown).toHaveText('Option 1');
    });

});