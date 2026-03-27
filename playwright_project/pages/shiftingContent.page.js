class ShiftingContentPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Shifting Content' });
        this.menuElementLink = page.getByRole('link', { name: 'Menu Element' });
        this.imageLink = page.getByRole('link', { name: 'An image' });
        this.listLink = page.getByRole('link', { name: 'List' });
    }

    async goto() {
        await this.page.goto('/shifting_content');
    }

    async getMenuElementPosition() {
        return this.menuElementLink.boundingBox();
    }
}
export default ShiftingContentPage;