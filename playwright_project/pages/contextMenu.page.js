class ContextMenuPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Context Menu' });
        this.hotSpot = page.locator('#hot-spot');
    }

    async goto() {
        await this.page.goto('/context_menu');
    }

    async rightClickHotSpot() {
        await this.hotSpot.click({ button: 'right' });
    }
}
export default ContextMenuPage;