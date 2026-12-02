import {test, expect} from '@playwright/test';
import {LoginPage} from '../../pages/LoginPage.js';

test('valid login to application', async({page}) => 
{

   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")

    const  login = new LoginPage(page);

    await login.loginToApplication("testuser","pass234");

})

test('invalid login to application', async({page}) => 
{

   await page.goto("https://mail.rediff.com/cgi-bin/login.cgi")

    const  login = new LoginPage(page);

    await login.loginToApplication("testuser","pass4567");

})