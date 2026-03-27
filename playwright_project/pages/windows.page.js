class WindowsPage {
    constructor(page) {
        this.page = page;
        this.openingNewWindowText = page.getByText('Opening a new window');
        this.clickHereLink = page.getByRole('link', { name: 'Click Here' });
    }

    async goto() {
        await this.page.goto('/windows');
    }

    async clickClickHere() {
        await this.clickHereLink.click();
    }
}
export default WindowsPage;