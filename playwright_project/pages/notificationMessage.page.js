class NotificationMessagePage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Notification Message' });
        this.notificationMessage = page.locator('#flash');
        this.loadNewMessageLink = page.getByRole('link', { name: 'Click here to load a new message' });
    }

    async goto() {
        await this.page.goto('/notification_message_rendered');
    }

    async clickLoadNewMessage() {
        await this.loadNewMessageLink.click();
    }

    async getNotificationMessageText() {
        return this.notificationMessage.textContent();
    }
}
export default NotificationMessagePage;