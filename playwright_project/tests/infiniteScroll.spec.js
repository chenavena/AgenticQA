import { test, expect } from '@playwright/test';
import InfiniteScrollPage from '../pages/infiniteScroll.page.js';

test.describe('Infinite Scroll Feature', () => {

    test('TC-055: Verify Infinite Scroll Loads Additional Content', async ({ page }) => {
        const infiniteScrollPage = new InfiniteScrollPage(page);
        await infiniteScrollPage.goto();
        await expect(infiniteScrollPage.heading).toBeVisible();
        await expect(infiniteScrollPage.heading).toHaveText('Infinite Scroll');

        const initialContentCount = await infiniteScrollPage.content.locator('div').count();
        expect(initialContentCount).toBeGreaterThan(0); // Expect initial content

        await infiniteScrollPage.scrollToBottom();
        // Wait for new content to be loaded. The site uses an internal mechanism to detect scroll.
        // We can wait for the count to increase.
        await page.waitForFunction((initialCount) => {
            return document.querySelectorAll('.jscroll-inner div').length > initialCount;
        }, initialContentCount);

        const newContentCount = await infiniteScrollPage.content.locator('div').count();
        expect(newContentCount).toBeGreaterThan(initialContentCount);
    });

    test('TC-096: Verify Infinite Scroll - Scrolling Beyond Available Content (Negative)', async ({ page }) => {
        const infiniteScrollPage = new InfiniteScrollPage(page);
        await infiniteScrollPage.goto();

        const maxScrollAttempts = 5; // Arbitrary limit to avoid infinite loop if no end
        let previousContentCount = 0;
        let currentContentCount = 0;

        for (let i = 0; i < maxScrollAttempts; i++) {
            previousContentCount = await infiniteScrollPage.content.locator('div').count();
            await infiniteScrollPage.scrollToBottom();
            // Give some time for content to potentially load
            await page.waitForTimeout(1000);
            currentContentCount = await infiniteScrollPage.content.locator('div').count();

            if (currentContentCount === previousContentCount) {
                // If content count hasn't increased, we might have hit the end
                break;
            }
        }

        // After multiple scrolls, verify that new content is no longer being added.
        // This means the last scroll attempt should not have increased the content count.
        await infiniteScrollPage.scrollToBottom(); // One more scroll to confirm
        await page.waitForTimeout(1000);
        const finalContentCount = await infiniteScrollPage.content.locator('div').count();
        expect(finalContentCount).toEqual(currentContentCount); // Content count should not change anymore
    });

});