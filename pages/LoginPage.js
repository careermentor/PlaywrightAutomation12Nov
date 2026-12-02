export class LoginPage
{
constructor(page)
{
    this.page=page;
    this.username_textfield = page.locator("#login1");
    this.password_textfield = page.locator("#password");
    this.rememberme_checkbox = page.locator("#remember");
    this.loginbutton_click = page.locator("//button[text()='Log In']");
    this.registernewrediff_click = page.locator("//a[text()='Get a new Rediffmail ID']");
    
}

    async loginToApplication(username, password)
    {
        await this.username_textfield.fill(username);
       await this.password_textfield.fill(password);
       await this.rememberme_checkbox.uncheck();
      await  this.loginbutton_click.click();
    }

     async registerForNewAccount()
    {
        await this.registernewrediff_click.click();
    }


}