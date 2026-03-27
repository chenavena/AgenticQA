class FloatingMenuPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Floating Menu' });
        this.menu = page.locator('#menu');
        this.content = page.locator('#content');
    }

    async goto() {
        await this.page.goto('/floating_menu');
    }

    async scrollDown() {
        await this.page.evaluate(() => window.scrollBy(0, document.body.scrollHeight));
    }
}
export default FloatingMenuPage;