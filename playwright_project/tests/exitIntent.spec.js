import { test, expect } from '@playwright/test';
import ExitIntentPage from '../pages/exitIntent.page.js';

test.describe('Exit Intent Feature', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/exit_intent');
    });

    test('TC-050: Verify Exit Intent Modal Display', async ({ page }) => {
        const exitIntentPage = new ExitIntentPage(page);
        // Trigger the modal by moving mouse out of viewport
        await exitIntentPage.triggerExitIntent();
        await expect(exitIntentPage.modal).toBeVisible();
        await expect(exitIntentPage.modal).toContainText('THIS IS A MODAL WINDOW');
        await expect(exitIntentPage.closeButton).toBeVisible();
    });

    test('TC-051: Verify Exit Intent Modal Close Control', async ({ page }) => {
        const exitIntentPage = new ExitIntentPage(page);
        await exitIntentPage.triggerExitIntent();
        await expect(exitIntentPage.modal).toBeVisible();
        await exitIntentPage.closeModal();
        await expect(exitIntentPage.modal).toBeHidden();
    });

});