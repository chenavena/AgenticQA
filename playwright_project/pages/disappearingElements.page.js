class DisappearingElementsPage {
    constructor(page) {
        this.page = page;
        this.descriptiveText = page.getByText('This example demonstrates when elements on a page change by disappearing/reappearing on each page load.');
        this.menuItems = page.locator('.example ul li a');
    }

    async goto() {
        await this.page.goto('/disappearing_elements');
    }

    async getMenuItems() {
        return this.menuItems.allTextContents();
    }
}
export default DisappearingElementsPage;