class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginHeading = page.getByRole('heading', { name: 'Login Page' });
        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('#flash.error');
        this.successMessage = page.locator('#flash.success');
        this.secureAreaHeading = page.getByRole('heading', { name: 'Secure Area' });
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
export default LoginPage;