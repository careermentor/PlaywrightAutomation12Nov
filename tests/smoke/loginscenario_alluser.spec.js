import {test, expect} from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage.js';
import multiuser from '../../testdata/allusers.json';


for (const user of multiuser)
{
test(`valid login to application ${user.id}`, async({page}) => 

{

   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")

    const  login = new LoginPage(page);

    await login.loginToApplication(user.username, user.password);

})
}