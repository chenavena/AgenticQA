class AddRemoveElementsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Add/Remove Elements' });
        this.addElementButton = page.getByRole('button', { name: 'Add Element' });
        this.deleteButtons = page.locator('.added-manually');
    }

    async goto() {
        await this.page.goto('/add_remove_elements/');
    }

    async clickAddElement() {
        await this.addElementButton.click();
    }

    async clickDeleteButton(index = 0) {
        await this.deleteButtons.nth(index).click();
    }
}
export default AddRemoveElementsPage;