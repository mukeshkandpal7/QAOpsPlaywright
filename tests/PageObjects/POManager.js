const {LoginPage}=require("./LoginPage");
const {ManageEvents}=require("./ManageEvents");
const {EventsPage}=require("./EventsPage");
const {BookTicketsPage}=require("./BookTicketsPage");
const {MyBookingsPage}=require("./MyBookingsPage");
const {HomePage}=require("./HomePage");

class POManager
{
    constructor(page)
    {
        this.page=page;
        this.loginPage=new LoginPage(page);
        this.ManageEvents=new ManageEvents(page);
        this.EventsPage=new EventsPage(page);
        this.BookTicketsPage=new BookTicketsPage(page);
        this.MyBookingsPage=new MyBookingsPage(page);
        this.HomePage=new HomePage(page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getManageEvents()
    {
        return this.ManageEvents;
    }

    getEventsPage()
    {
        return this.EventsPage;
    }

    getBookTicketsPage()
    {
        return this.BookTicketsPage;
    }

    getMyBookingsPage()
    {
        return this.MyBookingsPage;
    }

    getHomePage()
    {
        return this.HomePage;
    }
}
module.exports= {POManager};