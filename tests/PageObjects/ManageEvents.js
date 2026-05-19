class ManageEvents
{
    constructor(page)
    {
        this.page=page;
        this.adminbtn=page.getByRole("button",{name:'Admin'});
        this.manageEventBtn=page.locator(".absolute  [href*='/admin/event']");
        this.eventTitle=page.locator('#event-title-input');
        this.description = page.locator('#admin-event-form textarea');
        this.city=page.getByLabel("City");
        this.venue=page.getByLabel("Venue");
        this.eventDateTime=page.getByLabel('Event Date & Time');
        this.price=page.getByLabel('Price ($)');
        this.totalSeats=page.getByLabel('Total Seats');
        this.addEventBtn=page.locator('#add-event-btn');
    }

    async createEvent()
    {
        await this.adminbtn.click();
        await this.manageEventBtn.click();
        const EventTitle= `Test Event ${Date.now()}`;
        await this.eventTitle.fill(EventTitle);
        await this.description.fill('New test Event');
        await this.city.fill('Delhi');
        await this.venue.fill('Ambience');
        function futureDateValue()
        {
            const date=new Date();
            date.setDate(date.getDate()+1);
            return date.toISOString().slice(0,16);
        }
        const futureDate=futureDateValue();
        await this.eventDateTime.fill(futureDate);
        await this.price.fill('100');
        await this.totalSeats.fill('50');
        await this.addEventBtn.click();
    }
}
module.exports={ManageEvents};