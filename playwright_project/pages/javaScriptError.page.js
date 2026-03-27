class JavaScriptErrorPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'JavaScript error' });
    }

    async goto() {
        await this.page.goto('/javascript_error');
    }
}
export default JavaScriptErrorPage;