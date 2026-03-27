class ABTestPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { level: 3 }); // Can be "A/B Test Control" or "A/B Test Variation 1"
        this.paragraphText = page.locator('.example p');
    }

    async goto() {
        await this.page.goto('/abtest');
    }

    async getHeadingText() {
        return this.heading.textContent();
    }

    async getParagraphText() {
        return this.paragraphText.textContent();
    }
}
export default ABTestPage;