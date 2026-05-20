class MyBookingsPage
{
    constructor(page)
    {
        this.page=page;
        this.myBookingsLink=page.locator('#nav-bookings');
        this.bookingCards=page.locator('#booking-card');
    }

    async navigateToMyBookingsPage()
    {
        await this.myBookingsLink.click();
    }

}
module.exports={MyBookingsPage};