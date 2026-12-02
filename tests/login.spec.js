// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('validate login', async ({ page }) => {

test.setTimeout(60000); 

  await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

 //await page.locator('#login1').fill('testuser',{timeout: 45000});

  await page.keyboard.type("testuser");  //to type text, type method

  await page.keyboard.press("Tab");

  await page.keyboard.type("password123");  //to type text, type method

  page.keyboard.press("Enter");

 //await page.locator('#password').fill('pass1234');

 console.log(await page.locator('#remember').isChecked()); //true

 expect(await page.locator('#remember').isChecked()).toBeTruthy();

 const rememberme =  page.locator('#remember');

 //console.log(await expect(rememberme).toBeChecked());

  //await page.locator('#remember').check(); //it is already checked - nothing will happen

 await rememberme.uncheck(); //this will do uncheck

 console.log(await page.locator('#remember').isChecked()); //false

 expect(await page.locator('#remember').isChecked()).toBeFalsy();

 //await expect(rememberme).toBeChecked();

 const login_button = page.locator("//button[text()='Log In']");
 login_button.waitFor({
    state: "visible",
    timeout: 45000
});
await login_button.click();


 console.log(await login_button.isEnabled());



 await login_button.isVisible();


 
});
