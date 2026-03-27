import { test, expect } from '@playwright/test';
import FloatingMenuPage from '../pages/floatingMenu.page.js';

test.describe('Floating Menu Feature', () => {

    test('TC-064: Verify Floating Menu Visibility on Scroll', async ({ page }) => {
        const floatingMenuPage = new FloatingMenuPage(page);
        await floatingMenuPage.goto();
        await expect(floatingMenuPage.heading).toBeVisible();
        await expect(floatingMenuPage.heading).toHaveText('Floating Menu');
        await expect(floatingMenuPage.menu).toBeVisible();

        const initialMenuBoundingBox = await floatingMenuPage.menu.boundingBox();
        expect(initialMenuBoundingBox).not.toBeNull();

        await floatingMenuPage.scrollDown();
        await page.waitForTimeout(500); // Give a moment for scroll effects

        const scrolledMenuBoundingBox = await floatingMenuPage.menu.boundingBox();
        expect(scrolledMenuBoundingBox).not.toBeNull();

        // Assert that the menu's Y position relative to the viewport hasn't significantly changed
        // Allowing for minor pixel shifts due to rendering or Playwright's scroll simulation
        expect(scrolledMenuBoundingBox.y).toBeCloseTo(initialMenuBoundingBox.y, 5); // 5 pixels tolerance

        await expect(floatingMenuPage.menu).toBeVisible();
    });

    test('TC-097: Verify Floating Menu - Fast Scrolling (Edge)', async ({ page }) => {
        const floatingMenuPage = new FloatingMenuPage(page);
        await floatingMenuPage.goto();
        await expect(floatingMenuPage.menu).toBeVisible();

        const initialMenuY = (await floatingMenuPage.menu.boundingBox()).y;

        // Rapidly scroll up and down
        await page.evaluate(() => {
            window.scrollTo(0, document.body.scrollHeight);
            window.scrollTo(0, 0);
            window.scrollTo(0, document.body.scrollHeight / 2);
            window.scrollTo(0, document.body.scrollHeight);
            window.scrollTo(0, 0);
        });
        await page.waitForTimeout(1000); // Allow time for any flickering/layout shifts

        const finalMenuY = (await floatingMenuPage.menu.boundingBox()).y;

        // The menu should remain visibly fixed without significant vertical displacement or hiding.
        expect(finalMenuY).toBeCloseTo(initialMenuY, 5); // Still within a small tolerance
        await expect(floatingMenuPage.menu).toBeVisible();
    });

});