class DropdownPage {
    constructor(page) {
        this.page = page;
        this.dropdownHeading = page.getByRole('heading', { name: 'Dropdown List' });
        this.dropdown = page.locator('#dropdown');
    }

    async goto() {
        await this.page.goto('/dropdown');
    }

    async selectOption(optionText) {
        await this.dropdown.selectOption({ label: optionText });
    }
}
export default DropdownPage;