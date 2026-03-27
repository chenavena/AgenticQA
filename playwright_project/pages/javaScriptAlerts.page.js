class JavaScriptAlertsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'JavaScript Alerts' });
        this.jsAlertButton = page.getByRole('button', { name: 'Click for JS Alert' });
        this.jsConfirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
        this.jsPromptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
        this.resultText = page.locator('#result');
    }

    async goto() {
        await this.page.goto('/javascript_alerts');
    }

    async clickJsAlert() {
        await this.jsAlertButton.click();
    }

    async clickJsConfirm() {
        await this.jsConfirmButton.click();
    }

    async clickJsPrompt() {
        await this.jsPromptButton.click();
    }
}
export default JavaScriptAlertsPage;