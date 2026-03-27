import { test, expect } from '@playwright/test';
import DynamicContentPage from '../pages/dynamicContent.page.js';

test.describe('Dynamic Content Feature', () => {

    test('TC-038: Verify Dynamic Content Changes on Refresh (Edge)', async ({ page }) => {
        const dynamicContentPage = new DynamicContentPage(page);
        await dynamicContentPage.goto();

        const initialContent = [];
        for (let i = 0; i < await dynamicContentPage.contentBlocks.count(); i++) {
            initialContent.push(await dynamicContentPage.getContentText(i));
        }

        await page.reload();

        const newContent = [];
        for (let i = 0; i < await dynamicContentPage.contentBlocks.count(); i++) {
            newContent.push(await dynamicContentPage.getContentText(i));
        }

        // It's possible some content might be the same by chance, but we expect *some* changes
        // The simplest check is to ensure not all content blocks are identical.
        let contentChanged = false;
        for (let i = 0; i < initialContent.length; i++) {
            if (initialContent[i] !== newContent[i]) {
                contentChanged = true;
                break;
            }
        }
        expect(contentChanged).toBeTruthy();
    });

    test('TC-039: Verify Dynamic Content Static Mode', async ({ page }) => {
        const dynamicContentPage = new DynamicContentPage(page);
        await dynamicContentPage.goto(true); // Navigate with static mode parameter

        const initialContent = [];
        for (let i = 0; i < await dynamicContentPage.contentBlocks.count(); i++) {
            initialContent.push(await dynamicContentPage.getContentText(i));
        }

        await page.reload();

        const newContent = [];
        for (let i = 0; i < await dynamicContentPage.contentBlocks.count(); i++) {
            newContent.push(await dynamicContentPage.getContentText(i));
        }

        // In static mode, content should remain the same
        for (let i = 0; i < initialContent.length; i++) {
            expect(initialContent[i]).toEqual(newContent[i]);
        }
    });

});