import { test, expect } from '@playwright/test';
import GenericExamplePage from '../pages/genericExample.page.js';

test.describe('Generic Example Page Rendering', () => {

    test('TC-073: Verify Generic Example Page Rendering for Uninspected Modules', async ({ page }) => {
        // Example for /slow_resources
        const slowResourcesPage = new GenericExamplePage(page, '/slow_resources');
        await slowResourcesPage.goto();
        await expect(slowResourcesPage.heading).toBeVisible();
        await expect(slowResourcesPage.heading).toHaveText('Slow Resources');
        await expect(slowResourcesPage.descriptiveText).toContainText('This page will load a lot of resources slowly to demonstrate how that might affect a page.');

        // Example for /secure_file_download (this might require auth, but we test rendering)
        const secureFileDownloadPage = new GenericExamplePage(page, '/secure_file_download');
        await secureFileDownloadPage.goto();
        // This page redirects to login if not authenticated, so we check for the login page
        await expect(page).toHaveURL(/.*login/);
        await expect(page.getByRole('heading', {name: 'Login Page'})).toBeVisible();
    });

});