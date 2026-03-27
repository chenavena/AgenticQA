class DragAndDropPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Drag and Drop' });
        this.columnA = page.locator('#column-a');
        this.columnB = page.locator('#column-b');
    }

    async goto() {
        await this.page.goto('/drag_and_drop');
    }

    async dragAtoB() {
        await this.columnA.dragTo(this.columnB);
    }
}
export default DragAndDropPage;