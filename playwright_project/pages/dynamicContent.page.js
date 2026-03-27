class DynamicContentPage {
    constructor(page) {
        this.page = page;
        this.descriptiveText = page.getByText('This example demonstrates the ever-evolving nature of content on the World Wide Web.');
        this.contentBlocks = page.locator('.row .large-10.columns');
        this.staticContentLink = page.getByRole('link', { name: 'click here' });
    }

    async goto(staticMode = false) {
        if (staticMode) {
            await this.page.goto('/dynamic_content?with_content=static');
        } else {
            await this.page.goto('/dynamic_content');
        }
    }

    async getContentText(index) {
        return this.contentBlocks.nth(index).textContent();
    }

    async clickStaticContentLink() {
        await this.staticContentLink.click();
    }
}
export default DynamicContentPage;