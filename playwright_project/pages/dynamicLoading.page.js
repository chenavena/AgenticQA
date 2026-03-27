class DynamicLoadingPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Dynamically Loaded Page Elements' });
        this.example1Link = page.getByRole('link', { name: 'Example 1: Element on page that is hidden' });
        this.example2Link = page.getByRole('link', { name: 'Example 2: Element rendered after the fact' });
    }

    async goto() {
        await this.page.goto('/dynamic_loading');
    }

    async clickExample1() {
        await this.example1Link.click();
    }

    async clickExample2() {
        await this.example2Link.click();
    }
}
export default DynamicLoadingPage;