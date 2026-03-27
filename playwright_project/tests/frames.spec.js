import { test, expect } from '@playwright/test';
import FramesPage from '../pages/frames.page.js';

test.describe('Frames Feature', () => {

    test('TC-066: Verify Frames Page Examples Listing', async ({ page }) => {
        const framesPage = new FramesPage(page);
        await framesPage.goto();
        await expect(framesPage.heading).toBeVisible();
        await expect(framesPage.heading).toHaveText('Frames');
        await expect(framesPage.nestedFramesLink).toBeVisible();
        await expect(framesPage.nestedFramesLink).toHaveText('Nested Frames');
        await expect(framesPage.iFrameLink).toBeVisible();
        await expect(framesPage.iFrameLink).toHaveText('iFrame');
    });

    test('TC-067: Verify Navigation to Nested Frames', async ({ page }) => {
        const framesPage = new FramesPage(page);
        await framesPage.goto();
        await framesPage.clickNestedFrames();
        await expect(page).toHaveURL(/.*nested_frames/);

        // Verify presence of nested frames
        const topFrame = page.frameLocator('frame[name="frame-top"]');
        await expect(topFrame.locator('frame[name="frame-left"]')).toBeVisible();
        await expect(topFrame.locator('frame[name="frame-middle"]')).toBeVisible();
        await expect(topFrame.locator('frame[name="frame-right"]')).toBeVisible();
        await expect(page.frameLocator('frame[name="frame-bottom"]')).toBeVisible();

        // Example: check content in a nested frame
        await expect(topFrame.frameLocator('frame[name="frame-left"]').locator('body')).toContainText('LEFT');
        await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toContainText('BOTTOM');
    });

    test('TC-068: Verify Navigation to iFrame Example', async ({ page }) => {
        const framesPage = new FramesPage(page);
        await framesPage.goto();
        await framesPage.clickIFrame();
        await expect(page).toHaveURL(/.*iframe/);

        // Verify the rich text editor within the iframe
        const iframe = page.frameLocator('#mce_0_ifr');
        await expect(iframe.locator('body p')).toBeVisible();
        await expect(iframe.locator('body p')).toHaveText('Your content goes here.');
    });

});