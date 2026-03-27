import { test, expect } from '@playwright/test';
import FileUploaderPage from '../pages/fileUploader.page.js';
import path from 'path';

test.describe('File Upload Feature', () => {

    test('TC-013: Verify File Uploader Rendering', async ({ page }) => {
        const fileUploaderPage = new FileUploaderPage(page);
        await fileUploaderPage.goto();
        await expect(fileUploaderPage.heading).toBeVisible();
        await expect(fileUploaderPage.heading).toHaveText('File Uploader');
        await expect(fileUploaderPage.fileInput).toBeVisible();
        await expect(fileUploaderPage.uploadButton).toBeVisible();
    });

    test('TC-014: Verify File Upload Action', async ({ page }) => {
        const fileUploaderPage = new FileUploaderPage(page);
        await fileUploaderPage.goto();
        const filePath = path.join(__dirname, '..', 'test_data', 'upload.txt'); // Assuming a test_data folder with upload.txt
        await fileUploaderPage.fileInput.setInputFiles(filePath);
        await fileUploaderPage.uploadButton.click();
        await expect(fileUploaderPage.uploadedFiles).toBeVisible();
        await expect(fileUploaderPage.uploadedFiles).toHaveText('upload.txt'); // Assuming the filename is displayed
    });

    test('TC-015: Verify File Upload - No File Selected (Negative)', async ({ page }) => {
        const fileUploaderPage = new FileUploaderPage(page);
        await fileUploaderPage.goto();
        // Playwright's click on file input directly will open file dialog, but not trigger submission without selection.
        // To test no file selected, we just click upload without setting files.
        // We expect no custom error message from the application, but browser might prevent submission or show its own UI.
        // The expected behavior description is "browser's default file input behavior applies (no additional constraints observable)".
        // So we assert that there's no specific application-level error message.
        await fileUploaderPage.uploadButton.click();
        await expect(page.locator('#flash.error')).not.toBeVisible(); // Check for absence of application-specific error
    });

    // TC-090: Verify File Upload with Large File (Edge) - Cannot reliably test large file uploads without a real backend and large file.
    // TC-091: Verify File Upload with Unsupported File Format (Edge) - Similar to large file, backend needed for specific error handling.

});