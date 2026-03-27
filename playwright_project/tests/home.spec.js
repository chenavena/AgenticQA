import { test, expect } from '@playwright/test';
import HomePage from '../pages/home.page.js';

test.describe('Home Page and Global Features', () => {

    test('TC-001: Verify Home Page Displays Examples List', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();
        await expect(homePage.welcomeHeading).toBeVisible();
        await expect(homePage.welcomeHeading).toHaveText('Welcome to the-internet');
        await expect(homePage.availableExamplesSubheading).toBeVisible();
        await expect(homePage.availableExamplesSubheading).toHaveText('Available Examples');
        const exampleLinksCount = await homePage.exampleLinks.count();
        expect(exampleLinksCount).toBeGreaterThan(0);
        await expect(homePage.getExampleLink('Checkboxes')).toBeVisible();
        await expect(homePage.getExampleLink('File Upload')).toBeVisible();
        await expect(homePage.getExampleLink('Typos')).toBeVisible();
    });

    test('TC-002: Verify Global Footer Attribution', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto(); // Navigate to any example page, home page has footer
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); // Scroll to bottom
        await expect(homePage.footer).toBeVisible();
        await expect(homePage.footer).toHaveText('Powered by Elemental Selenium');
    });

});