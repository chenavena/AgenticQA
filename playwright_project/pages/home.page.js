class HomePage {
    constructor(page) {
        this.page = page;
        this.welcomeHeading = page.getByRole('heading', { name: 'Welcome to the-internet' });
        this.availableExamplesSubheading = page.getByRole('heading', { name: 'Available Examples' });
        this.exampleLinks = page.locator('#content ul li a');
        this.footer = page.getByText('Powered by Elemental Selenium');
    }

    async goto() {
        await this.page.goto('/');
    }

    async getExampleLink(name) {
        return this.page.getByRole('link', { name: name });
    }
}
export default HomePage;