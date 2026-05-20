class HomePage
{
    constructor(page)
    {
        this.page=page;
        this.logoutBtn=page.getByRole('button', {name: ' Sign Out '});
    }

    async ValidateLogout()
    {
        await this.logoutBtn.click();
    }
}
module.exports={HomePage};