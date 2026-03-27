class JQueryUIMenuPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'JQuery UI - Menu' });
        this.menu = page.locator('#menu');
        this.enabledMenuItem = page.getByRole('link', { name: 'Enabled' });
        this.downloadsMenuItem = page.locator('#ui-id-4');
        this.backToJQueryUI = page.locator('#ui-id-5');
    }

    async goto() {
        await this.page.goto('/jqueryui/menu');
    }

    async hoverMenuItem(itemText) {
        await this.page.getByRole('link', { name: itemText, exact: true }).hover();
    }
}
export default JQueryUIMenuPage;