class HorizontalSliderPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Horizontal Slider' });
        this.slider = page.locator('input[type="range"]');
        this.sliderValue = page.locator('#range');
    }

    async goto() {
        await this.page.goto('/horizontal_slider');
    }

    async moveSlider(value) {
        // Playwright's fill method works well for range inputs
        await this.slider.fill(String(value));
    }

    async getSliderValue() {
        return this.sliderValue.textContent();
    }
}
export default HorizontalSliderPage;