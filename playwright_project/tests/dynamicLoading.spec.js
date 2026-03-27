import { test, expect } from '@playwright/test';
import DynamicLoadingPage from '../pages/dynamicLoading.page.js';

test.describe('Dynamic Loading Feature', () => {

    test('TC-012: Verify Dynamic Loading Examples Overview', async ({ page }) => {
        const dynamicLoadingPage = new DynamicLoadingPage(page);
        await dynamicLoadingPage.goto();
        await expect(dynamicLoadingPage.heading).toBeVisible();
        await expect(dynamicLoadingPage.heading).toHaveText('Dynamically Loaded Page Elements');
        await expect(dynamicLoadingPage.example1Link).toBeVisible();
        await expect(dynamicLoadingPage.example1Link).toHaveText('Example 1: Element on page that is hidden');
        await expect(dynamicLoadingPage.example2Link).toBeVisible();
        await expect(dynamicLoadingPage.example2Link).toHaveText('Example 2: Element rendered after the fact');
    });

});