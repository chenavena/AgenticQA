import { test, expect } from '@playwright/test';
import FileDownloadPage from '../pages/fileDownload.page.js';
import path from 'path';
import fs from 'fs';

test.describe('File Download Feature', () => {

    test('TC-056: Verify File Download Links Rendering', async ({ page }) => {
        const fileDownloadPage = new FileDownloadPage(page);
        await fileDownloadPage.goto();
        await expect(fileDownloadPage.heading).toBeVisible();
        await expect(fileDownloadPage.heading).toHaveText('File Downloader');
        await expect(fileDownloadPage.fileLinks.first()).toBeVisible();
        await expect(fileDownloadPage.fileLinks.first()).not.toBeEmpty(); // Ensure links have text/content
    });

    test('TC-057: Verify File Download Action', async ({ page }) => {
        const fileDownloadPage = new FileDownloadPage(page);
        await fileDownloadPage.goto();

        const downloadPromise = page.waitForEvent('download');
        // Click on a specific file link. The first one is usually a good candidate.
        const fileName = await fileDownloadPage.fileLinks.first().textContent();
        await fileDownloadPage.clickFileLink(fileName);
        const download = await downloadPromise;

        // Verify the downloaded file
        expect(download.suggestedFilename()).toBe(fileName);

        // Save the file to a temporary path and check if it exists
        const filePath = path.join(__dirname, 'temp', download.suggestedFilename());
        await download.saveAs(filePath);
        expect(fs.existsSync(filePath)).toBeTruthy();
        fs.unlinkSync(filePath); // Clean up the downloaded file
    });

});