import { test, expect } from '@playwright/test';
import NotificationMessagePage from '../pages/notificationMessage.page.js';

test.describe('Notification Messages Feature', () => {

    test('TC-025: Verify Notification Message Rendering', async ({ page }) => {
        const notificationPage = new NotificationMessagePage(page);
        await notificationPage.goto();
        await expect(notificationPage.heading).toBeVisible();
        await expect(notificationPage.heading).toHaveText('Notification Message');
        await expect(notificationPage.notificationMessage).toBeVisible();
        await expect(notificationPage.notificationMessage).toContainText(/Action successful|Action unsuccessful, please try again/); // Random messages
    });

    test('TC-026: Verify Loading New Notification Message', async ({ page }) => {
        const notificationPage = new NotificationMessagePage(page);
        await notificationPage.goto();
        const initialMessage = await notificationPage.getNotificationMessageText();
        await notificationPage.clickLoadNewMessage();
        // Wait for potential message change or new message to appear
        await page.waitForFunction((initial) => {
            const current = document.querySelector('#flash').textContent;
            return current !== initial;
        }, initialMessage);
        const newMessage = await notificationPage.getNotificationMessageText();
        await expect(newMessage).not.toEqual(initialMessage); // Expecting a different message
        await expect(notificationPage.notificationMessage).toBeVisible();
        await expect(notificationPage.notificationMessage).toContainText(/Action successful|Action unsuccessful, please try again/);
    });

});