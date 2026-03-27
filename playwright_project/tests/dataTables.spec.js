import { test, expect } from '@playwright/test';
import DataTablesPage from '../pages/dataTables.page.js';

test.describe('Sortable Data Tables Feature', () => {

    test('TC-023: Verify Data Tables Rendering', async ({ page }) => {
        const dataTablesPage = new DataTablesPage(page);
        await dataTablesPage.goto();
        await expect(dataTablesPage.heading).toBeVisible();
        await expect(dataTablesPage.heading).toHaveText('Data Tables');
        await expect(page.getByText('Example 1')).toBeVisible();
        await expect(page.getByText('Example 2')).toBeVisible();
        const expectedHeaders = ['Last Name', 'First Name', 'Email', 'Due', 'Web Site', 'Action'];
        await expect(dataTablesPage.table1.locator('thead th')).toHaveText(expectedHeaders);
        await expect(dataTablesPage.table2.locator('thead th')).toHaveText(expectedHeaders);
        // Verify some rows exist
        await expect(dataTablesPage.table1.locator('tbody tr').first()).toBeVisible();
        await expect(dataTablesPage.table2.locator('tbody tr').first()).toBeVisible();
    });

    test('TC-024: Verify Row Actions (Edit/Delete) Representation in Data Tables', async ({ page }) => {
        const dataTablesPage = new DataTablesPage(page);
        await dataTablesPage.goto();
        await expect(dataTablesPage.table1.locator('tbody tr').first().getByRole('link', { name: 'edit' })).toBeVisible();
        await expect(dataTablesPage.table1.locator('tbody tr').first().getByRole('link', { name: 'delete' })).toBeVisible();
        await expect(dataTablesPage.table2.locator('tbody tr').first().getByRole('link', { name: 'edit' })).toBeVisible();
        await expect(dataTablesPage.table2.locator('tbody tr').first().getByRole('link', { name: 'delete' })).toBeVisible();
    });

});