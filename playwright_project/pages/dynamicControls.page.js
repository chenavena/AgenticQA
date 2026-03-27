class DynamicControlsPage {
    constructor(page) {
        this.page = page;
        this.descriptiveText = page.getByText('This example demonstrates when elements (e.g., checkbox, input field, etc.) are changed asynchronously.');
        this.checkbox = page.locator('#checkbox input');
        this.removeButton = page.getByRole('button', { name: 'Remove' });
        this.addButton = page.getByRole('button', { name: 'Add' });
        this.inputField = page.locator('#input-example input');
        this.enableButton = page.getByRole('button', { name: 'Enable' });
        this.disableButton = page.getByRole('button', { name: 'Disable' });
        this.message = page.locator('#message');
    }

    async goto() {
        await this.page.goto('/dynamic_controls');
    }

    async clickRemoveButton() {
        await this.removeButton.click();
    }

    async clickAddButton() {
        await this.addButton.click();
    }

    async clickEnableButton() {
        await this.enableButton.click();
    }

    async clickDisableButton() {
        await this.disableButton.click();
    }
}
export default DynamicControlsPage;