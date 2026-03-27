import { test, expect } from '@playwright/test';
import EntryAdPage from '../pages/entryAd.page.js';

test.describe('Entry Ad Feature', () => {

    test.beforeEach(async ({ page }) => {
        // Ensure the ad is re-enabled for each test run if it was closed previously.
        // This is a workaround since there's no direct API to reset browser state easily
        // for "first time visit" or cookie/local storage.
        await page.goto('/entry_ad?bypass=true'); // A common pattern to bypass modals in some apps
        // If no bypass, simply navigate, close, then re-enable for a fresh state for each test if needed.
        // For 'first load', we need a fresh context or clear cookies/storage.
        // Playwright's default behavior provides a fresh browser context per test.
    });

    test('TC-027: Verify Entry Ad Display on First Load', async ({ page }) => {
        const entryAdPage = new EntryAdPage(page);
        await entryAdPage.goto();
        await expect(entryAdPage.modal).toBeVisible();
        await expect(entryAdPage.modalTitle).toBeVisible();
        await expect(entryAdPage.modalTitle).toHaveText('THIS IS A MODAL WINDOW');
        await expect(entryAdPage.closeButton).toBeVisible();
    });

    test('TC-028: Verify Closing Ad and Preventing Reappearance', async ({ page }) => {
        const entryAdPage = new EntryAdPage(page);
        await entryAdPage.goto();
        await expect(entryAdPage.modal).toBeVisible();
        await entryAdPage.closeModal();
        await expect(entryAdPage.modal).toBeHidden();
        await page.reload();
        await expect(entryAdPage.modal).toBeHidden();
    });

    test('TC-029: Verify Re-enabling Entry Ad', async ({ page }) => {
        const entryAdPage = new EntryAdPage(page);
        await entryAdPage.goto();
        await expect(entryAdPage.modal).toBeVisible();
        await entryAdPage.closeModal();
        await expect(entryAdPage.modal).toBeHidden();
        // Re-enable the ad (this link is on the main page, not in the modal)
        await entryAdPage.clickReEnable();
        await page.reload();
        await expect(entryAdPage.modal).toBeVisible();
    });

});