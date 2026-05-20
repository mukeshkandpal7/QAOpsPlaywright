class BookTicketsPage
{
    constructor(page)
    {
        this.page=page;
        this.fullName=page.getByLabel('Full Name');
        this.email=page.locator('#customer-email');
        this.phoneNumber=page.getByPlaceholder('+91 98765 43210');
        this.confirmBookingBtn=page.locator('.confirm-booking-btn');
    }

    async fillDetailsAndBookTickets()
    {
        await this.fullName.fill('Mukesh Kandpal');
        await this.email.fill('mukeshkandpal7@gmail.com');
        await this.phoneNumber.fill('1234567890');
        await this.confirmBookingBtn.click();
    }

}
module.exports={BookTicketsPage};