const {LoginPage}=require("./LoginPage");
const {ManageEvents}=require("./ManageEvents");

class POManager
{
    constructor(page)
    {
        this.page=page;
        this.loginPage=new LoginPage(page);
        this.ManageEvents=new ManageEvents(page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getManageEvents()
    {
        return this.ManageEvents;
    }
}
module.exports= {POManager};