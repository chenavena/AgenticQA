class ShadowDomPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Shadow DOM' });
        this.shadowHost = page.locator('my-paragraph');
    }

    async goto() {
        await this.page.goto('/shadowdom');
    }

    async getShadowDomText() {
        return this.page.evaluate(() => {
            const shadowHost = document.querySelector('my-paragraph');
            return shadowHost.shadowRoot.querySelector('slot[name="my-text"]').assignedNodes()[0].textContent;
        });
    }
}
export default ShadowDomPage;