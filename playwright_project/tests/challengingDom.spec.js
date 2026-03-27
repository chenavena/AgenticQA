import { test, expect } from '@playwright/test';
import ChallengingDomPage from '../pages/challengingDom.page.js';

test.describe('Challenging DOM Feature', () => {

    test('TC-049: Verify Challenging DOM Table and Locators Description', async ({ page }) => {
        const challengingDomPage = new ChallengingDomPage(page);
        await challengingDomPage.goto();
        await expect(challengingDomPage.heading).toBeVisible();
        await expect(challengingDomPage.heading).toHaveText('Challenging DOM');

        const expectedHeaders = ['Lorem', 'Ipsum', 'Dolor', 'Sit', 'Amet', 'Diceret', 'Action'];
        await expect(challengingDomPage.table.locator('thead th')).toHaveText(expectedHeaders);

        await expect(challengingDomPage.table.locator('tbody tr').first()).toBeVisible();
        await expect(challengingDomPage.table.locator('tbody tr').first().getByRole('link', { name: 'edit' })).toBeVisible();
        await expect(challengingDomPage.table.locator('tbody tr').first().getByRole('link', { name: 'delete' })).toBeVisible();

        // Check for presence of description about difficult locators
        await expect(page.locator('.example')).toContainText('The toughest part of this one is to find good locators.');

        // Verify the buttons are present (their IDs change, so use other locators)
        await expect(challengingDomPage.blueButton).toBeVisible();
        await expect(challengingDomPage.redButton).toBeVisible();
        await expect(challengingDomPage.greenButton).toBeVisible();
    });

});