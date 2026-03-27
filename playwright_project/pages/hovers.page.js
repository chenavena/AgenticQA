class HoversPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Hovers' });
        this.userImages = page.locator('.figure');
    }

    async goto() {
        await this.page.goto('/hovers');
    }

    async hoverOverUser(index) {
        await this.userImages.nth(index).hover();
    }

    async getUserDetails(index) {
        return this.userImages.nth(index).locator('.figcaption').textContent();
    }
}
export default HoversPage;