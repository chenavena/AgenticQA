import { test, expect } from '@playwright/test';
import JavaScriptErrorPage from '../pages/javaScriptError.page.js';

test.describe('JavaScript Error Feature', () => {

    test('TC-053: Verify JavaScript Error on Load (Edge)', async ({ page }) => {
        const jsErrorPage = new JavaScriptErrorPage(page);

        // Listen for console messages, specifically errors
        let consoleErrorFound = false;
        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrorFound = true;
                expect(msg.text()).toContain('Cannot read properties of undefined'); // Specific error observed on the site
            }
        });

        await jsErrorPage.goto();

        // Wait for a short period to ensure any async errors have a chance to log
        await page.waitForTimeout(1000);

        // Assert that a console error was detected
        expect(consoleErrorFound).toBeTruthy();

        // Assert that the page is at least partially accessible (e.g., heading is visible)
        await expect(jsErrorPage.heading).toBeVisible();
        await expect(jsErrorPage.heading).toHaveText('JavaScript error');
    });

});