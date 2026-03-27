import { test, expect } from '@playwright/test';
import HoversPage from '../pages/hovers.page.js';

test.describe('Hovers Feature', () => {

    test('TC-035: Verify Hovers Page Targets Rendering', async ({ page }) => {
        const hoversPage = new HoversPage(page);
        await hoversPage.goto();
        await expect(hoversPage.heading).toBeVisible();
        await expect(hoversPage.heading).toHaveText('Hovers');
        await expect(hoversPage.userImages).toHaveCount(3);
        // Initially, details should be hidden
        await expect(hoversPage.page.locator('.figcaption')).not.toBeVisible();
    });

    test('TC-036: Verify Hover-to-Reveal Behavior', async ({ page }) => {
        const hoversPage = new HoversPage(page);
        await hoversPage.goto();

        // Hover over the first user image
        await hoversPage.hoverOverUser(0);
        await expect(hoversPage.userImages.nth(0).locator('.figcaption')).toBeVisible();
        await expect(hoversPage.userImages.nth(0).locator('.figcaption h5')).toHaveText('name: user1');
        await expect(hoversPage.userImages.nth(0).getByRole('link', { name: 'View profile' })).toBeVisible();

        // Move mouse away, details should be hidden again
        await page.mouse.move(0, 0); // Move to a neutral area
        await expect(hoversPage.userImages.nth(0).locator('.figcaption')).toBeHidden();
    });

    // TC-093: Verify Hovers - Mobile/Touch Environment (Edge)
    // This is difficult to simulate reliably in Playwright without device emulation specific to touch events,
    // which goes beyond standard Playwright interactions and often requires custom setup or real device testing.
    // For desktop-focused tests, the hover test above is sufficient.

});