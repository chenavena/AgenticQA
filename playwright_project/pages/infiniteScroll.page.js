class InfiniteScrollPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Infinite Scroll' });
        this.content = page.locator('.jscroll-inner');
    }

    async goto() {
        await this.page.goto('/infinite_scroll');
    }

    async scrollToBottom() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    }
}
export default InfiniteScrollPage;