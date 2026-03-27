class ForgotPasswordPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Forgot Password' });
        this.emailInput = page.getByLabel('E-mail');
        this.retrievePasswordButton = page.getByRole('button', { name: 'Retrieve password' });
    }

    async goto() {
        await this.page.goto('/forgot_password');
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async clickRetrievePassword() {
        await this.retrievePasswordButton.click();
    }
}
export default ForgotPasswordPage;