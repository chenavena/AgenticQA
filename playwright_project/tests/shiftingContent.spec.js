import { test, expect } from '@playwright/test';
import ShiftingContentPage from '../pages/shiftingContent.page.js';

test.describe('Shifting Content Feature', () => {

    test('TC-071: Verify Shifting Content Page Examples', async ({ page }) => {
        const shiftingContentPage = new ShiftingContentPage(page);
        await shiftingContentPage.goto();
        await expect(shiftingContentPage.heading).toBeVisible();
        await expect(shiftingContentPage.heading).toHaveText('Shifting Content');
        await expect(shiftingContentPage.menuElementLink).toBeVisible();
        await expect(shiftingContentPage.menuElementLink).toHaveText('Menu Element');
        await expect(shiftingContentPage.imageLink).toBeVisible();
        await expect(shiftingContentPage.imageLink).toHaveText('An image');
        await expect(shiftingContentPage.listLink).toBeVisible();
        await expect(shiftingContentPage.listLink).toHaveText('List');
        await expect(page.locator('.example')).toContainText('This is a page where content shifts around on each load.');
    });

    test('TC-072: Verify Shifting Content on Reload (Edge)', async ({ page }) => {
        const shiftingContentPage = new ShiftingContentPage(page);
        await shiftingContentPage.goto();

        const initialPosition = await shiftingContentPage.getMenuElementPosition();
        expect(initialPosition).not.toBeNull();

        await page.reload();
        await page.waitForLoadState('domcontentloaded'); // Ensure page is reloaded

        const newPosition = await shiftingContentPage.getMenuElementPosition();
        expect(newPosition).not.toBeNull();

        // Assert that the position has changed, but not by a huge amount (pixel shifts)
        // We expect some variance, so direct equality check will fail.
        expect(newPosition.x).not.toBeCloseTo(initialPosition.x, 1); // Not equal, but close enough for shifts
        expect(newPosition.y).not.toBeCloseTo(initialPosition.y, 1); // Not equal, but close enough for shifts
    });

});