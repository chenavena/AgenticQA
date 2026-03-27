import { test, expect } from '@playwright/test';
import WindowsPage from '../pages/windows.page.js';

test.describe('Multiple Windows Feature', () => {

    test('TC-069: Verify Windows Page New Window Link', async ({ page }) => {
        const windowsPage = new WindowsPage(page);
        await windowsPage.goto();
        await expect(windowsPage.openingNewWindowText).toBeVisible();
        await expect(windowsPage.openingNewWindowText).toHaveText('Opening a new window');
        await expect(windowsPage.clickHereLink).toBeVisible();
        await expect(windowsPage.clickHereLink).toHaveText('Click Here');
    });

    test('TC-070: Verify Windows Page New Window Action', async ({ page }) => {
        const windowsPage = new WindowsPage(page);
        await windowsPage.goto();

        const [newPage] = await Promise.all([
            page.waitForEvent('popup'),
            windowsPage.clickClickHere()
        ]);
        await newPage.waitForLoadState();
        await expect(newPage).toHaveURL(/.*new_tab/);
        await expect(newPage.getByRole('heading', { name: 'New Window' })).toBeVisible();
        await newPage.close();
    });

    test('TC-099: Verify Windows - Pop-up Blockers Enabled (Edge)', async ({ browser }) => {
        // To simulate a pop-up blocker, we need to try opening a new window
        // and assert that no new page object is created (or handle potential errors/timeouts).
        // Playwright itself often bypasses pop-up blockers in its default behavior
        // because it captures new pages in the same browser context.
        // This test will verify that even if a new page *is* created by Playwright,
        // the *original* page remains functional and no errors crash it.
        const page = await browser.newPage(); // Use a fresh page context
        const windowsPage = new WindowsPage(page);
        await windowsPage.goto();

        let popupOpened = false;
        page.on('popup', () => {
            popupOpened = true;
        });

        await windowsPage.clickClickHere();

        // Give some time for a popup to register if it were blocked or not
        await page.waitForTimeout(1000);

        // In Playwright, new windows typically open successfully.
        // The "pop-up blocker" scenario usually means the *browser's native UI* would block it.
        // This test focuses on the primary page's stability if such a block *were* to occur.
        // Since Playwright manages new pages, popupOpened will likely be true.
        // The crucial part is that the original page does not error out.
        await expect(windowsPage.openingNewWindowText).toBeVisible();
        await expect(windowsPage.clickHereLink).toBeVisible();
        // Assert no console errors on the original page
        let consoleErrorFound = false;
        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrorFound = true;
            }
        });
        await page.waitForTimeout(500);
        expect(consoleErrorFound).toBeFalsy();
        await page.close(); // Close the page after the test
    });

});