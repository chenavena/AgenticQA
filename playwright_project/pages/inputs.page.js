class InputsPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Inputs' });
        this.numberInput = page.getByRole('textbox');
    }

    async goto() {
        await this.page.goto('/inputs');
    }

    async enterNumber(number) {
        await this.numberInput.fill(String(number));
    }

    async getValue() {
        return this.numberInput.inputValue();
    }
}
export default InputsPage;