class GenericExamplePage {
    constructor(page, path) {
        this.page = page;
        this.path = path;
        this.heading = page.locator('h3');
        this.descriptiveText = page.locator('.example');
    }

    async goto() {
        await this.page.goto(this.path);
    }

    async getHeadingText() {
        return this.heading.textContent();
    }

    async getDescriptiveText() {
        return this.descriptiveText.textContent();
    }
}
export default GenericExamplePage;