class EventsPage
{
    constructor(page)
    {
        this.page=page;
        this.eventsPage=page.locator('#nav-events');
        this.eventCards=page.locator('#event-card');
        this.bookingReferenceNumber=page.locator('.booking-ref');
    }

    async navigateToEventsPage()
    {
        await this.eventsPage.click();
        await this.eventCards.nth(0).waitFor();
    }

    async clickBookNow(EventTitle)
    {
        await this.eventCards.filter({hasText: EventTitle}).locator('[data-testid="book-now-btn"]').click();
    }
}
module.exports={EventsPage};