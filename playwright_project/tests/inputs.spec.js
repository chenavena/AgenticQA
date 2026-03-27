import { test, expect } from '@playwright/test';
import InputsPage from '../pages/inputs.page.js';

test.describe('Inputs Feature', () => {

    test('TC-041: Verify Inputs Page Numeric Input Field Rendering', async ({ page }) => {
        const inputsPage = new InputsPage(page);
        await inputsPage.goto();
        await expect(inputsPage.heading).toBeVisible();
        await expect(inputsPage.heading).toHaveText('Inputs');
        await expect(inputsPage.numberInput).toBeVisible();
        await expect(inputsPage.page.getByText('Number')).toBeVisible(); // Label "Number"
        await expect(inputsPage.numberInput).toHaveAttribute('type', 'number');
    });

    test('TC-042: Verify Inputs Page Numeric Entry Behavior', async ({ page }) => {
        const inputsPage = new InputsPage(page);
        await inputsPage.goto();
        await inputsPage.enterNumber(123);
        await expect(inputsPage.numberInput).toHaveValue('123');

        // Test up/down arrow keys (simulate keyboard input)
        await inputsPage.numberInput.focus();
        await page.keyboard.press('ArrowUp');
        await expect(inputsPage.numberInput).toHaveValue('124');
        await page.keyboard.press('ArrowDown');
        await expect(inputsPage.numberInput).toHaveValue('123');
    });

    test('TC-043: Verify Inputs Page Non-Numeric Character Handling (Edge)', async ({ page }) => {
        const inputsPage = new InputsPage(page);
        await inputsPage.goto();
        await inputsPage.numberInput.type('abc'); // Attempt to type non-numeric characters
        await expect(inputsPage.numberInput).toHaveValue(''); // Expect no value or empty string
        await inputsPage.numberInput.type('1a2b3');
        await expect(inputsPage.numberInput).toHaveValue('123'); // Browser typically filters non-numeric
    });

    test('TC-088: Verify Input Field Accepts Large Numeric Values (Boundary)', async ({ page }) => {
        const inputsPage = new InputsPage(page);
        await inputsPage.goto();
        const largeNumber = '999999999999999999';
        await inputsPage.enterNumber(largeNumber);
        await expect(inputsPage.numberInput).toHaveValue(largeNumber);
    });

    test('TC-089: Verify Input Field Accepts Small/Negative Numeric Values (Boundary)', async ({ page }) => {
        const inputsPage = new InputsPage(page);
        await inputsPage.goto();
        const negativeNumber = '-123';
        await inputsPage.enterNumber(negativeNumber);
        await expect(inputsPage.numberInput).toHaveValue(negativeNumber);
    });

});