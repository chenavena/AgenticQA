import { test, expect } from '@playwright/test';
import JavaScriptAlertsPage from '../pages/javaScriptAlerts.page.js';

test.describe('JavaScript Alerts Feature', () => {

    test('TC-016: Verify JavaScript Alerts Page Rendering', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        await expect(jsAlertsPage.heading).toBeVisible();
        await expect(jsAlertsPage.heading).toHaveText('JavaScript Alerts');
        await expect(jsAlertsPage.jsAlertButton).toBeVisible();
        await expect(jsAlertsPage.jsConfirmButton).toBeVisible();
        await expect(jsAlertsPage.jsPromptButton).toBeVisible();
        await expect(jsAlertsPage.resultText).toBeVisible();
        await expect(jsAlertsPage.resultText).toHaveText('Result:');
    });

    test('TC-017: Verify Basic JavaScript Alert Trigger', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('alert');
            expect(dialog.message()).toBe('I am a JS Alert'); // Specific text from observation
            await dialog.accept();
        });
        await jsAlertsPage.clickJsAlert();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You successfully clicked an alert');
    });

    test('TC-018: Verify JavaScript Confirm Dialog Trigger', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            expect(dialog.message()).toBe('I am a JS Confirm'); // Specific text from observation
            await dialog.accept();
        });
        await jsAlertsPage.clickJsConfirm();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You clicked: Ok');
    });

    test('TC-019: Verify JavaScript Confirm Dialog Cancellation (Negative)', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('confirm');
            await dialog.dismiss();
        });
        await jsAlertsPage.clickJsConfirm();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You clicked: Cancel');
    });

    test('TC-020: Verify JavaScript Prompt Dialog Trigger', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('prompt');
            expect(dialog.message()).toBe('I am a JS prompt'); // Specific text from observation
            await dialog.type('Test Input');
            await dialog.accept();
        });
        await jsAlertsPage.clickJsPrompt();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You entered: Test Input');
    });

    test('TC-021: Verify JavaScript Prompt Dialog Cancellation (Negative)', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        page.on('dialog', async dialog => {
            expect(dialog.type()).toBe('prompt');
            await dialog.dismiss();
        });
        await jsAlertsPage.clickJsPrompt();
        await expect(jsAlertsPage.resultText).toHaveText('Result: You entered: null');
    });

    test('TC-092: Verify JavaScript Alerts - Rapid Clicks (Edge)', async ({ page }) => {
        const jsAlertsPage = new JavaScriptAlertsPage(page);
        await jsAlertsPage.goto();
        let dialogCount = 0;
        page.on('dialog', async dialog => {
            dialogCount++;
            await dialog.accept();
        });
        for (let i = 0; i < 5; i++) {
            await jsAlertsPage.clickJsAlert();
        }
        expect(dialogCount).toBe(5);
        await expect(jsAlertsPage.resultText).toHaveText('Result: You successfully clicked an alert');
    });

});