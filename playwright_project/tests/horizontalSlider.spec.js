import { test, expect } from '@playwright/test';
import HorizontalSliderPage from '../pages/horizontalSlider.page.js';

test.describe('Horizontal Slider Feature', () => {

    test('TC-044: Verify Horizontal Slider Rendering', async ({ page }) => {
        const sliderPage = new HorizontalSliderPage(page);
        await sliderPage.goto();
        await expect(sliderPage.heading).toBeVisible();
        await expect(sliderPage.heading).toHaveText('Horizontal Slider');
        await expect(sliderPage.slider).toBeVisible();
        await expect(sliderPage.sliderValue).toBeVisible();
    });

    test('TC-045: Verify Horizontal Slider Value Update on Movement', async ({ page }) => {
        const sliderPage = new HorizontalSliderPage(page);
        await sliderPage.goto();

        await sliderPage.moveSlider(2.5);
        await expect(sliderPage.getSliderValue()).resolves.toBe('2.5');

        await sliderPage.moveSlider(4);
        await expect(sliderPage.getSliderValue()).resolves.toBe('4');

        // Test with keyboard arrows
        await sliderPage.slider.focus();
        await page.keyboard.press('ArrowLeft'); // Decrement by 0.5
        await expect(sliderPage.getSliderValue()).resolves.toBe('3.5');
        await page.keyboard.press('ArrowRight'); // Increment by 0.5
        await expect(sliderPage.getSliderValue()).resolves.toBe('4');
    });

    test('TC-094: Verify Horizontal Slider - Movement Beyond Extremes (Edge)', async ({ page }) => {
        const sliderPage = new HorizontalSliderPage(page);
        await sliderPage.goto();

        // Move to minimum and try to go further left
        await sliderPage.moveSlider(0);
        await expect(sliderPage.getSliderValue()).resolves.toBe('0');
        await sliderPage.slider.focus();
        await page.keyboard.press('ArrowLeft');
        await expect(sliderPage.getSliderValue()).resolves.toBe('0'); // Should remain at min

        // Move to maximum and try to go further right
        await sliderPage.moveSlider(5);
        await expect(sliderPage.getSliderValue()).resolves.toBe('5');
        await sliderPage.slider.focus();
        await page.keyboard.press('ArrowRight');
        await expect(sliderPage.getSliderValue()).resolves.toBe('5'); // Should remain at max
    });

});