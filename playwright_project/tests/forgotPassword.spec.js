import { test, expect } from '@playwright/test';
import ForgotPasswordPage from '../pages/forgotPassword.page.js';

test.describe('Forgot Password Feature', () => {

    test('TC-058: Verify Forgot Password Form Rendering', async ({ page }) => {
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.goto();
        await expect(forgotPasswordPage.heading).toBeVisible();
        await expect(forgotPasswordPage.heading).toHaveText('Forgot Password');
        await expect(forgotPasswordPage.emailInput).toBeVisible();
        await expect(forgotPasswordPage.emailInput).toHaveAttribute('type', 'text'); // Assuming text type
        await expect(page.getByText('E-mail')).toBeVisible(); // Label for email input
        await expect(forgotPasswordPage.retrievePasswordButton).toBeVisible();
        await expect(forgotPasswordPage.retrievePasswordButton).toHaveText('Retrieve password');
    });

    test('TC-059: Verify Forgot Password Form Submission (Positive)', async ({ page }) => {
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.goto();
        await forgotPasswordPage.enterEmail('test@example.com');
        await forgotPasswordPage.clickRetrievePassword();
        // The SRS states "further behavior is not described... and thus is not constrained."
        // We will assert a successful navigation or a generic message if available,
        // or simply that no client-side errors occur.
        // Based on observation, it navigates to /email_sent
        await expect(page).toHaveURL(/.*email_sent/);
        await expect(page.getByRole('heading', { name: 'Internal Server Error' })).toBeVisible(); // This site's dummy endpoint returns 500
        // We expect no client-side errors, but the server responds with an error page.
    });

    test('TC-060: Verify Forgot Password - Empty Email (Edge)', async ({ page }) => {
        const forgotPasswordPage = new ForgotPasswordPage(page);
        await forgotPasswordPage.goto();
        await forgotPasswordPage.enterEmail(''); // Leave empty
        await forgotPasswordPage.clickRetrievePassword();

        // The SRS says: "application may accept and process without specific UI error."
        // So we expect to see the same "Internal Server Error" as a valid submission,
        // or a browser-level validation message.
        // Based on observation, the site's backend handles empty email like any other submission, leading to /email_sent
        await expect(page).toHaveURL(/.*email_sent/);
        await expect(page.getByRole('heading', { name: 'Internal Server Error' })).toBeVisible();
    });

});