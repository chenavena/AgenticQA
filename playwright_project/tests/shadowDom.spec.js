import { test, expect } from '@playwright/test';
import ShadowDomPage from '../pages/shadowDom.page.js';

test.describe('Shadow DOM Feature', () => {

    test('TC-065: Verify Shadow DOM Demonstration', async ({ page }) => {
        const shadowDomPage = new ShadowDomPage(page);
        await shadowDomPage.goto();
        await expect(shadowDomPage.heading).toBeVisible();
        await expect(shadowDomPage.heading).toHaveText('Shadow DOM');

        // Verify content within the shadow DOM
        // Direct locator on page won't work for shadow DOM by default
        const shadowText = await shadowDomPage.page.evaluate(() => {
            const shadowHost = document.querySelector('my-paragraph');
            return shadowHost.shadowRoot.querySelector('slot[name="my-text"]').assignedNodes()[0].textContent;
        });
        expect(shadowText).toContain('My default text');

        // Also check for the repeated lines as they are within the shadow DOM structure
        const repeatedLines = await shadowDomPage.page.evaluate(() => {
            const shadowHost = document.querySelector('my-paragraph');
            const listItems = Array.from(shadowHost.shadowRoot.querySelectorAll('ul li'));
            return listItems.map(li => li.textContent);
        });
        expect(repeatedLines).toEqual(expect.arrayContaining(['Let's have some different text!', 'In a list!']));
    });

});