class FileDownloadPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'File Downloader' });
        this.fileLinks = page.locator('.example a');
    }

    async goto() {
        await this.page.goto('/download');
    }

    async clickFileLink(fileName) {
        await this.page.getByRole('link', { name: fileName }).click();
    }
}
export default FileDownloadPage;