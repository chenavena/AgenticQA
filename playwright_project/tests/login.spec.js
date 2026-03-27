import { test, expect } from '@playwright/test';
import LoginPage from '../pages/login.page.js';

test.describe('Form Authentication / Login Feature', () => {

    test('TC-005: Verify Login Form Rendering', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await expect(loginPage.loginHeading).toBeVisible();
        await expect(loginPage.usernameInput).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();
        await expect(loginPage.loginButton).toBeVisible();
    });

    test('TC-006: Successful Login with Valid Credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('tomsmith', 'SuperSecretPassword!');
        await expect(page).toHaveURL(/.*secure/);
        await expect(loginPage.successMessage).toBeVisible();
        await expect(loginPage.successMessage).toContainText('You logged into a secure area!');
        await expect(loginPage.secureAreaHeading).toBeVisible();
    });

    test('TC-007: Error Handling for Invalid Credentials (Negative)', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('wronguser', 'wrongpass');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Your username is invalid!');
        await expect(page).not.toHaveURL(/.*secure/);
    });

    test('TC-008: Error Handling for Empty Username/Password (Edge)', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login('', '');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Your username is invalid!');
        await expect(page).not.toHaveURL(/.*secure/);
    });

});