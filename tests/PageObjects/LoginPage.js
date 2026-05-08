class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username=page.locator('#email');
        this.password=page.locator('#password');
        this.SignInButton = page.locator('#login-btn');
    }

    async Invokebrowser(baseurl)
    {
        await this.page.goto(baseurl);
    }

    async ValidateLogin(username,password)
    {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.SignInButton.click();
        await this.page.waitForLoadState('networkidle');
    }
}
module.exports={LoginPage};