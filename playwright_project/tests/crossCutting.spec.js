import { test, expect } from '@playwright/test';
import HomePage from '../pages/home.page.js';
import CheckboxesPage from '../pages/checkboxes.page.js';
import LoginPage from '../pages/login.page.js';
import DropdownPage from '../pages/dropdown.page.js';
import AddRemoveElementsPage from '../pages/addRemoveElements.page.js';
import GeolocationPage from '../pages/geolocation.page.js';
import JavaScriptAlertsPage from '../pages/javaScriptAlerts.page.js';
import ContextMenuPage from '../pages/contextMenu.page.js';

test.describe('Cross-Cutting Non-Functional Requirements', () => {

    test('TC-074: Verify General Usability - Minimalistic Structure', async ({ page }) => {
        // Test various pages for minimalistic structure
        const homePage = new HomePage(page);
        await homePage.goto();
        await expect(homePage.welcomeHeading).toBeVisible(); // Minimal headings, simple list of links

        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.goto();
        await expect(checkboxesPage.checkbox1).toBeVisible(); // Simple controls, not cluttered

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.usernameInput).toBeVisible(); // Basic form, minimal styling

        // The assertion here is more observational than concrete.
        // It relies on the visual simplicity that Playwright itself doesn't directly assert.
        // We assert the presence of key elements, implying a simple structure.
    });

    test('TC-075: Verify General Usability - Explanatory Text', async ({ page }) => {
        // Test pages with explicit explanatory text
        const typosPage = new HomePage(page); // Using HomePage to navigate and then checking for text on typos page
        await typosPage.page.goto('/typos');
        await expect(typosPage.page.locator('.example p')).toContainText('This example demonstrates a typo being introduced.');

        const dynamicContentPage = new HomePage(page);
        await dynamicContentPage.page.goto('/dynamic_content');
        await expect(dynamicContentPage.page.locator('.example p')).toContainText('This example demonstrates the ever-evolving nature of content on the World Wide Web.');

        const disappearingElementsPage = new HomePage(page);
        await disappearingElementsPage.page.goto('/disappearing_elements');
        await expect(disappearingElementsPage.page.locator('.example p')).toContainText('This example demonstrates when elements on a page change by disappearing/reappearing on each page load.');
    });

    test('TC-076: Verify General Usability - Visually Distinguishable Controls', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.loginButton).toBeVisible();
        await expect(loginPage.loginButton).toHaveCSS('background-color', /rgb\(43, 166, 203\)|#2ba6cb/i); // Example: check button-like color

        const addRemovePage = new AddRemoveElementsPage(page);
        await addRemovePage.goto();
        await expect(addRemovePage.addElementButton).toBeVisible();
        await expect(addRemovePage.addElementButton).toHaveCSS('background-color', /rgb\(37, 109, 179\)|#256db3/i); // Example: check button-like color

        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();
        await expect(geolocationPage.whereAmIButton).toBeVisible();
        await expect(geolocationPage.whereAmIButton).toHaveCSS('background-color', /rgb\(43, 166, 203\)|#2ba6cb/i); // Example: check button-like color
    });

    test('TC-077: Verify General Usability - Simple and Unobtrusive Visual Appearance', async ({ page }) => {
        // This is a qualitative assessment. Playwright can only verify visible elements, not "unobtrusiveness".
        // We assert the absence of overly complex or distracting elements.
        const homePage = new HomePage(page);
        await homePage.goto();
        await expect(page.locator('img')).not.toBeVisible(); // No large, distracting images on home page
        // No complex animations, flashing elements, etc.
    });

    test('TC-078: Verify General Usability - Consistent and Intuitive Feel', async ({ page }) => {
        // This is also largely qualitative. We can check for consistent footer, header presence.
        const homePage = new HomePage(page);
        await homePage.goto();
        await expect(homePage.welcomeHeading).toBeVisible();
        await expect(homePage.footer).toBeVisible();

        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.goto();
        await expect(page.locator('h3')).toBeVisible(); // Every page has a main heading
        await expect(page.getByText('Powered by Elemental Selenium')).toBeVisible(); // Consistent footer

        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(page.getByText('Powered by Elemental Selenium')).toBeVisible(); // Consistent footer
    });

    test('TC-079: Verify Performance - Basic Static Content Rendering Time', async ({ page }) => {
        const start = Date.now();
        const checkboxesPage = new CheckboxesPage(page);
        await checkboxesPage.goto();
        await page.waitForLoadState('domcontentloaded');
        const end = Date.now();
        const loadTime = end - start;
        expect(loadTime).toBeLessThan(2000); // Expect load time to be less than 2 seconds (arbitrary reasonable time)
        await expect(checkboxesPage.checkbox1).toBeVisible(); // Ensure content rendered
    });

    test('TC-080: Verify Performance - Slow Resources Page Shell Load', async ({ page }) => {
        // This test will only verify that the page *starts* loading and the main heading is visible,
        // as the actual "slowness" is intentional and we don't assert fast loading for this page.
        const slowResourcesPage = new GenericExamplePage(page, '/slow_resources');
        await slowResourcesPage.goto();
        await expect(slowResourcesPage.heading).toBeVisible();
        await expect(slowResourcesPage.heading).toHaveText('Slow Resources');
        // We don't assert fast load, only that the initial shell is present.
    });

    test('TC-081: Verify Performance - Dynamic Behaviors After Reload', async ({ page }) => {
        // For /dynamic_content
        const dynamicContentPage = new DynamicContentPage(page);
        await dynamicContentPage.goto();
        await page.reload({ waitUntil: 'domcontentloaded' });
        // The expectation is that new content renders *immediately* after reload.
        // We can't perfectly measure "immediately" but we can check for its presence.
        await expect(dynamicContentPage.contentBlocks.first()).toBeVisible();

        // For /typos
        const typosPage = new TyposPage(page);
        await typosPage.goto();
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(typosPage.typoText).toBeVisible();

        // For /disappearing_elements
        const disappearingElementsPage = new DisappearingElementsPage(page);
        await disappearingElementsPage.goto();
        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(disappearingElementsPage.descriptiveText).toBeVisible();
    });

    test('TC-082: Verify Reliability - All Example Pages Accessible (Positive)', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();
        const links = await homePage.exampleLinks.all();
        for (const link of links) {
            const linkText = await link.textContent();
            // Skip "Exit Intent" as it immediately triggers a modal on load which complicates simple navigation check.
            // Skip "Status Codes" as it's designed to link to error pages for demonstration.
            if (linkText && !['Exit Intent', 'Status Codes'].includes(linkText)) {
                await test.step(`Checking link: ${linkText}`, async () => {
                    await link.click();
                    await page.waitForLoadState('domcontentloaded');
                    await expect(page.locator('body')).not.toContainText('404 Not Found'); // Generic check for 404
                    await expect(page).not.toHaveTitle(/404/); // Check page title for 404
                    await page.goBack();
                });
            }
        }
    });

    test('TC-083: Verify Reliability - Randomized Behaviors Without JavaScript Errors', async ({ page }) => {
        // For /typos
        const typosPage = new TyposPage(page);
        let consoleErrorFoundTypos = false;
        page.on('console', msg => { if (msg.type() === 'error') consoleErrorFoundTypos = true; });
        for (let i = 0; i < 5; i++) {
            await typosPage.goto();
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(200); // Give time for scripts to run
            expect(consoleErrorFoundTypos).toBeFalsy();
            consoleErrorFoundTypos = false; // Reset for next iteration
        }

        // For /dynamic_content
        const dynamicContentPage = new DynamicContentPage(page);
        let consoleErrorFoundDynamic = false;
        page.on('console', msg => { if (msg.type() === 'error') consoleErrorFoundDynamic = true; });
        for (let i = 0; i < 5; i++) {
            await dynamicContentPage.goto();
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(200);
            expect(consoleErrorFoundDynamic).toBeFalsy();
            consoleErrorFoundDynamic = false;
        }

        // For /notification_message_rendered
        const notificationPage = new NotificationMessagePage(page);
        let consoleErrorFoundNotification = false;
        page.on('console', msg => { if (msg.type() === 'error') consoleErrorFoundNotification = true; });
        for (let i = 0; i < 5; i++) {
            await notificationPage.goto();
            await page.waitForLoadState('domcontentloaded');
            await page.waitForTimeout(200);
            expect(consoleErrorFoundNotification).toBeFalsy();
            consoleErrorFoundNotification = false;
        }
    });

    test('TC-084: Verify Reliability - Repeated Navigation, Refresh, and Interaction Cycles', async ({ page }) => {
        const addRemovePage = new AddRemoveElementsPage(page);
        for (let i = 0; i < 3; i++) { // Repeat 3 cycles
            await addRemovePage.goto();
            // Perform interactions
            await addRemovePage.clickAddElement();
            await addRemovePage.clickAddElement();
            await expect(addRemovePage.deleteButtons).toHaveCount(2);
            await addRemovePage.clickDeleteButton(0);
            await expect(addRemovePage.deleteButtons).toHaveCount(1);

            // Navigate away and back
            await page.goto('/checkboxes');
            await expect(page).toHaveURL(/.*checkboxes/);
        }
        // Final check that the page is still functional
        await addRemovePage.goto();
        await expect(addRemovePage.addElementButton).toBeVisible();
    });

    test('TC-085: Verify Compatibility - Modern Desktop Browser Support', async ({ page }) => {
        // This test is mostly covered by running Playwright tests on Chromium, Firefox, and WebKit (if configured).
        // Here, we can just ensure basic page loads and elements are visible.
        const homePage = new HomePage(page);
        await homePage.goto();
        await expect(homePage.welcomeHeading).toBeVisible();

        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();
        await expect(geolocationPage.whereAmIButton).toBeVisible();

        // No direct Playwright assertion for "browser support" beyond running the tests.
        // The success of other tests implies this.
    });

    test('TC-086: Verify Compatibility - Browser-Native UI Patterns for Dialogs', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();

        // Alert
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('alert');
            await dialog.accept();
        });
        await jsAlertsPage.clickJsAlert();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You successfully clicked an alert');

        // Confirm
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            await dialog.accept();
        });
        await jsAlertsPage.clickJsConfirm();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You clicked: Ok');

        // Prompt
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('prompt');
            await dialog.accept('test');
        });
        await jsAlertsPage.clickJsPrompt();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You entered: test');

        // Context Menu (alert is the result of selecting the item)
        const contextMenuPage = new ContextMenuPage(page);
        await contextMenuPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('alert');
            await dialog.accept();
        });
        await contextMenuPage.rightClickHotSpot();
    });

    test('TC-087: Verify Compatibility - Multiple Windows and Tabs', async ({ page }) => {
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
        await expect(windowsPage.clickHereLink).toBeVisible(); // Original page remains functional
    });

    test('TC-100: Verify JavaScript Error Page - Error Presence and Accessibility (Edge)', async ({ page }) => {
        const jsErrorPage = new JavaScriptErrorPage(page);
        let consoleErrorFound = false;
        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrorFound = true;
                // Assert specific error message if known, otherwise just its presence
                expect(msg.text()).toContain('Cannot read properties of undefined');
            }
        });

        await jsErrorPage.goto();
        await page.waitForLoadState('domcontentloaded');
        await page.waitForTimeout(500); // Give time for the error to propagate

        expect(consoleErrorFound).toBeTruthy();

        // Verify page remains partially accessible
        await expect(jsErrorPage.heading).toBeVisible();
        await expect(jsErrorPage.heading).toHaveText('JavaScript error');
        await expect(page.locator('body')).toContainText('This page has a javascript error in the onload event.');
    });

});