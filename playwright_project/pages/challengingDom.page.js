class ChallengingDomPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Challenging DOM' });
        this.table = page.locator('.large-10.columns table');
        this.blueButton = page.locator('.large-2.columns a.button').nth(0);
        this.redButton = page.locator('.large-2.columns a.button.alert').nth(0);
        this.greenButton = page.locator('.large-2.columns a.button.success').nth(0);
    }

    async goto() {
        await this.page.goto('/challenging_dom');
    }

    async getTableHeaders() {
        return this.table.locator('thead th').allTextContents();
    }

    async getTableRowActions(rowNumber) {
        return this.table.locator(`tbody tr:nth-child(${rowNumber}) td`).nth(6).locator('a').allTextContents();
    }
}
export default ChallengingDomPage;