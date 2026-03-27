import { test, expect } from '@playwright/test';
import DynamicControlsPage from '../pages/dynamicControls.page.js';

test.describe('Dynamic Controls Feature', () => {

    test('TC-011: Verify Dynamic Controls Page Displays Asynchronous Controls', async ({ page }) => {
        const dynamicControlsPage = new DynamicControlsPage(page);
        await dynamicControlsPage.goto();
        await expect(dynamicControlsPage.descriptiveText).toBeVisible();
        await expect(dynamicControlsPage.checkbox).toBeVisible();
        await expect(dynamicControlsPage.removeButton).toBeVisible();
        await expect(dynamicControlsPage.inputField).toBeDisabled(); // Initially disabled
        await expect(dynamicControlsPage.enableButton).toBeVisible();
    });

    // Additional tests for dynamic controls would involve waiting for elements to appear/disappear/change state
    // For example:
    // test('Remove and Add checkbox', async ({ page }) => {
    //     const dynamicControlsPage = new DynamicControlsPage(page);
    //     await dynamicControlsPage.goto();
    //     await dynamicControlsPage.clickRemoveButton();
    //     await expect(dynamicControlsPage.checkbox).toBeHidden();
    //     await expect(dynamicControlsPage.message).toHaveText("It's gone!");
    //     await dynamicControlsPage.clickAddButton();
    //     await expect(dynamicControlsPage.checkbox).toBeVisible();
    //     await expect(dynamicControlsPage.message).toHaveText("It's back!");
    // });

    // test('Enable and Disable input field', async ({ page }) => {
    //     const dynamicControlsPage = new DynamicControlsPage(page);
    //     await dynamicControlsPage.goto();
    //     await expect(dynamicControlsPage.inputField).toBeDisabled();
    //     await dynamicControlsPage.clickEnableButton();
    //     await expect(dynamicControlsPage.inputField).toBeEnabled();
    //     await expect(dynamicControlsPage.message).toHaveText("It's enabled!");
    //     await dynamicControlsPage.clickDisableButton();
    //     await expect(dynamicControlsPage.inputField).toBeDisabled();
    //     await expect(dynamicControlsPage.message).toHaveText("It's disabled!");
    // });

});