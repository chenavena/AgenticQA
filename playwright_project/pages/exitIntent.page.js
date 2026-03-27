class ExitIntentPage {
    constructor(page) {
        this.page = page;
        this.modal = page.locator('.modal');
        this.closeButton = page.getByRole('button', { name: 'Close' });
    }

    async goto() {
        await this.page.goto('/exit_intent');
    }

    async triggerExitIntent() {
        // Move mouse to top-left corner, then outside viewport
        await this.page.mouse.move(10, 10);
        await this.page.mouse.move(0, 0);
    }

    async closeModal() {
        await this.closeButton.click();
    }
}
export default ExitIntentPage;