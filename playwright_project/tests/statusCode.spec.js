import { test, expect } from '@playwright/test';
import StatusCodesPage from '../pages/statusCode.page.js';

test.describe('Status Codes Feature', () => {

    test('TC-040: Verify Status Codes Page Explanations', async ({ page }) => {
        const statusCodesPage = new StatusCodesPage(page);
        await statusCodesPage.goto();
        await expect(statusCodesPage.heading).toBeVisible();
        await expect(statusCodesPage.heading).toHaveText('Status Codes');
        await expect(statusCodesPage.description).toContainText('Here's a list of http status codes');
        const links = await statusCodesPage.getStatusCodeLinks();
        expect(links).toEqual(expect.arrayContaining(['200', '301', '404', '500']));
        await expect(statusCodesPage.page.getByRole('link', { name: 'here' })).toBeVisible(); // Link to full list
    });

});