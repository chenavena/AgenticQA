class DataTablesPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Data Tables' });
        this.table1 = page.locator('#table1');
        this.table2 = page.locator('#table2');
    }

    async goto() {
        await this.page.goto('/tables');
    }

    async getTable1Headers() {
        return this.table1.locator('th').allTextContents();
    }

    async getTable2Headers() {
        return this.table2.locator('th').allTextContents();
    }

    async getTable1RowActions(rowNumber) {
        return this.table1.locator(`tbody tr:nth-child(${rowNumber}) .action`).allTextContents();
    }

    async getTable2RowActions(rowNumber) {
        return this.table2.locator(`tbody tr:nth-child(${rowNumber}) .action`).allTextContents();
    }
}
export default DataTablesPage;