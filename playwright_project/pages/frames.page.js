class FramesPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Frames' });
        this.nestedFramesLink = page.getByRole('link', { name: 'Nested Frames' });
        this.iFrameLink = page.getByRole('link', { name: 'iFrame' });
    }

    async goto() {
        await this.page.goto('/frames');
    }

    async clickNestedFrames() {
        await this.nestedFramesLink.click();
    }

    async clickIFrame() {
        await this.iFrameLink.click();
    }
}
export default FramesPage;