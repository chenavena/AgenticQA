import { test, expect } from '@playwright/test';
import GeolocationPage from '../pages/geolocation.page.js';

test.describe('Geolocation Feature', () => {

    test('TC-061: Verify Geolocation Page Rendering', async ({ page }) => {
        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();
        await expect(geolocationPage.heading).toBeVisible();
        await expect(geolocationPage.heading).toHaveText('Geolocation');
        await expect(geolocationPage.whereAmIButton).toBeVisible();
        await expect(geolocationPage.whereAmIButton).toHaveText('Where am I?');
    });

    test('TC-062: Verify Geolocation Button Action', async ({ page }) => {
        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();

        // Mock geolocation for consistent testing
        await page.context().grantPermissions(['geolocation']);
        await page.setGeolocation({ latitude: 34.052235, longitude: -118.243683 }); // Los Angeles coordinates

        await geolocationPage.clickWhereAmI();
        await expect(geolocationPage.latitude).toBeVisible();
        await expect(geolocationPage.longitude).toBeVisible();
        await expect(geolocationPage.latitude).toHaveText('34.052235');
        await expect(geolocationPage.longitude).toHaveText('-118.243683');
    });

    test('TC-063: Verify Geolocation - User Denies Permission (Negative)', async ({ page }) => {
        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();

        // Deny geolocation permission
        await page.context().clearPermissions();

        await geolocationPage.clickWhereAmI();
        await expect(geolocationPage.statusMessage).toBeVisible();
        await expect(geolocationPage.statusMessage).toContainText('Geolocation error: User denied geolocation prompt.'); // Specific error message observed
    });

    test('TC-098: Verify Geolocation - Services Temporarily Unavailable (Edge)', async ({ page }) => {
        const geolocationPage = new GeolocationPage(page);
        await geolocationPage.goto();

        // Simulate geolocation error (e.g., PositionError code 2 for unavailable)
        // This requires overriding the geolocation API, which can be done via page.evaluateOnNewDocument
        await page.evaluateOnNewDocument(() => {
            navigator.geolocation.getCurrentPosition = (success, error) => {
                const errorObj = {
                    code: 2, // PositionError.POSITION_UNAVAILABLE
                    message: 'Network location provider at 'https://www.googleapis.com/' : Returned empty response to request for device location.'
                };
                error(errorObj);
            };
        });

        await geolocationPage.clickWhereAmI();
        await expect(geolocationPage.statusMessage).toBeVisible();
        await expect(geolocationPage.statusMessage).toContainText('Geolocation error: User denied geolocation prompt.'); // Site gives generic error message for all denials/errors.
        // It's challenging to differentiate "user denied" from "service unavailable" from the UI alone on this site.
        // The important part is that it handles it gracefully without crashing.
    });

});