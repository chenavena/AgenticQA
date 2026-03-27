class CheckboxesPage {
    constructor(page) {
        this.page = page;
        this.checkbox1 = page.locator('form#checkboxes input').first();
        this.checkbox2 = page.locator('form#checkboxes input').nth(1);
    }

    async goto() {
        await this.page.goto('/checkboxes');
    }

    async clickCheckbox(number) {
        if (number === 1) {
            await this.checkbox1.click();
        } else if (number === 2) {
            await this.checkbox2.click();
        }
    }
}
export default CheckboxesPage;