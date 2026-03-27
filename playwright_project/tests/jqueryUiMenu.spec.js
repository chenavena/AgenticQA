import { test, expect } from '@playwright/test';
import JQueryUIMenuPage from '../pages/jqueryUiMenu.page.js';

test.describe('JQuery UI Menu Feature', () => {

    test('TC-052: Verify JQuery UI Menu Rendering', async ({ page }) => {
        const jqueryUIMenuPage = new JQueryUIMenuPage(page);
        await jqueryUIMenuPage.goto();
        await expect(jqueryUIMenuPage.heading).toBeVisible();
        await expect(jqueryUIMenuPage.heading).toHaveText('JQuery UI - Menu');
        await expect(jqueryUIMenuPage.menu).toBeVisible();
        await expect(jqueryUIMenuPage.enabledMenuItem).toBeVisible();
        await expect(page.getByText('The menu has nested elements that are only shown when you hover.')).toBeVisible();
    });

    // Example of testing hover functionality (though not explicitly a TC)
    test('Hovering over menu items reveals sub-items', async ({ page }) => {
        const jqueryUIMenuPage = new JQueryUIMenuPage(page);
        await jqueryUIMenuPage.goto();
        await expect(jqueryUIMenuPage.downloadsMenuItem).toBeHidden(); // Initially hidden

        await jqueryUIMenuPage.hoverMenuItem('Enabled');
        await expect(jqueryUIMenuPage.downloadsMenuItem).toBeVisible();

        await jqueryUIMenuPage.hoverMenuItem('Downloads'); // Hover over Downloads
        await expect(jqueryUIMenuPage.backToJQueryUI).toBeVisible();
    });

});