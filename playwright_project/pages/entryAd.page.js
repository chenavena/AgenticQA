class EntryAdPage {
    constructor(page) {
        this.page = page;
        this.modal = page.locator('.modal');
        this.modalTitle = page.locator('.modal-title');
        this.closeButton = page.getByRole('button', { name: 'Close' });
        this.reEnableLink = page.getByRole('link', { name: 'click here' });
    }

    async goto() {
        await this.page.goto('/entry_ad');
    }

    async closeModal() {
        await this.closeButton.click();
    }

    async clickReEnable() {
        await this.reEnableLink.click();
    }
}
export default EntryAdPage;