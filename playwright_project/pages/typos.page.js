class TyposPage {
    constructor(page) {
        this.page = page;
        this.typoText = page.locator('.example p').first();
    }

    async goto() {
        await this.page.goto('/typos');
    }

    async getTypoText() {
        return this.typoText.textContent();
    }
}
export default TyposPage;