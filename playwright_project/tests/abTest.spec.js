import { test, expect } from '@playwright/test';
import ABTestPage from '../pages/abTest.page.js';

test.describe('A/B Test Feature', () => {

    test('TC-037: Verify A/B Test Page Description', async ({ page }) => {
        const abTestPage = new ABTestPage(page);
        await abTestPage.goto();
        const headingText = await abTestPage.getHeadingText();
        expect(headingText).toMatch(/A\/B Test (Control|Variation \d)|No A\/B Test/);
        await expect(abTestPage.paragraphText).toContainText('Also known as split testing.');
    });

});