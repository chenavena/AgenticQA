class StatusCodesPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Status Codes' });
        this.description = page.locator('.example p');
        this.statusCodeLinks = page.locator('.example ul li a');
    }

    async goto() {
        await this.page.goto('/status_codes');
    }

    async getStatusCodeLinks() {
        return this.statusCodeLinks.allTextContents();
    }
}
export default StatusCodesPage;