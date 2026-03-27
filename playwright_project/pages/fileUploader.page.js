class FileUploaderPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'File Uploader' });
        this.fileInput = page.locator('#file-upload');
        this.uploadButton = page.locator('#file-submit');
        this.uploadedFiles = page.locator('#uploaded-files');
    }

    async goto() {
        await this.page.goto('/upload');
    }

    async uploadFile(filePath) {
        await this.fileInput.setInputFiles(filePath);
        await this.uploadButton.click();
    }

    async getConfirmationMessage() {
        return this.uploadedFiles.textContent();
    }
}
export default FileUploaderPage;