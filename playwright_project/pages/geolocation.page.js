class GeolocationPage {
    constructor(page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Geolocation' });
        this.whereAmIButton = page.getByRole('button', { name: 'Where am I?' });
        this.latitude = page.locator('#lat-value');
        this.longitude = page.locator('#long-value');
        this.statusMessage = page.locator('#error'); // Assuming an error message will appear here
    }

    async goto() {
        await this.page.goto('/geolocation');
    }

    async clickWhereAmI() {
        await this.whereAmIButton.click();
    }

    async getLatitude() {
        return this.latitude.textContent();
    }

    async getLongitude() {
        return this.longitude.textContent();
    }

    async getStatusMessage() {
        return this.statusMessage.textContent();
    }
}
export default GeolocationPage;