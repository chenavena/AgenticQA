import { test, expect } from '@playwright/test';
import LargeDeepDomPage from '../pages/largeDeepDom.page.js';

test.describe('Large & Deep DOM Feature', () => {

    test('TC-054: Verify Large & Deep DOM Structure', async ({ page }) => {
        const largeDeepDomPage = new LargeDeepDomPage(page);
        await largeDeepDomPage.goto();
        await expect(largeDeepDomPage.heading).toBeVisible();
        await expect(largeDeepDomPage.heading).toHaveText('Large & Deep DOM');
        await expect(largeDeepDomPage.noSiblingsHeading).toBeVisible();
        await expect(largeDeepDomPage.noSiblingsHeading).toHaveText('No Siblings');
        await expect(largeDeepDomPage.siblingsHeading).toBeVisible();
        await expect(largeDeepDomPage.siblingsHeading).toHaveText('Siblings');
        await expect(largeDeepDomPage.table).toBeVisible();
        await expect(largeDeepDomPage.table.locator('tr')).toHaveCount(50); // Example check for number of rows
        await expect(largeDeepDomPage.table.locator('td')).toHaveCount(50 * 50); // Example check for number of cells (50x50 table)
    });

    test('TC-095: Verify Large & Deep DOM - Responsiveness (Edge)', async ({ page }) => {
        const largeDeepDomPage = new LargeDeepDomPage(page);
        await largeDeepDomPage.goto();

        // Quickly scroll up and down
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
            window.scrollTo(0, 0);
            window.scrollTo(0, document.body.scrollHeight / 2);
        });

        // Ensure page remains responsive (no freezing/unresponsive scripts)
        // This is hard to assert directly, but checking for element visibility after scrolling is an indirect measure.
        await expect(largeDeepDomPage.heading).toBeVisible();
        await expect(largeDeepDomPage.table).toBeVisible();

        // No console errors should occur
        let consoleErrorFound = false;
        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrorFound = true;
            }
        });
        await page.waitForTimeout(500); // Give some time for errors to appear if any
        expect(consoleErrorFound).toBeFalsy();
    });

});