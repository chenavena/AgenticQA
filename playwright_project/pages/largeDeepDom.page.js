class LargeDeepDomPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Large & Deep DOM' });
        this.noSiblingsHeading = page.getByRole('heading', { name: 'No Siblings' });
        this.siblingsHeading = page.getByRole('heading', { name: 'Siblings' });
        this.table = page.locator('#sibling-rows');
    }

    async goto() {
        await this.page.goto('/large');
    }
}
export default LargeDeepDomPage;