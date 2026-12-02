// @ts-check
import { test, expect } from '@playwright/test';

test('validate registration', async ({ page }) => {
  await page.goto('https://mail.rediff.com/cgi-bin/login.cgi'); //action

  const loginpageURL = page.url();

  console.log(loginpageURL);

  //to compare complete url
  //await expect(page).toHaveURL(loginpageURL);

  //to compare few strings
  await expect(page).toHaveURL(/login/);  //comparison - are we in the login page

  

  await page.getByText("Get a new Rediffmail ID").click({timeout: 45000});

   const register_pagetitle = page.title();
  console.log(await register_pagetitle);

  await expect(page).toHaveTitle(await register_pagetitle);

  //await expect(page).toHaveTitle(/Rediffmail/);

  const full_attribute = page.getByPlaceholder('Enter your full name');

  const fullname_att_value = await full_attribute.getAttribute("placeholder"); //
  console.log(fullname_att_value); //Enter your full name

  expect(full_attribute).toBe(fullname_att_value);

  //expect(page.getByPlaceholder('Enter your full name')).toHaveAttribute("Enter your full name");


  await page.getByPlaceholder('Enter your full name').fill('testuser');

//await page.getByPlaceholder('Enter your full name').clear();

  await page.getByPlaceholder('Enter Rediffmail ID').fill('modisantosh12nov2026');

  await page.locator("[class='day']").selectOption({ index: 3});

  await page.locator("[class='middle month']").selectOption("04"); //value 

//await page.locator("[class='middle month']").selectOption({value:"05"}); //value 

  await page.locator("[class='year']").selectOption({label:"2007"});  //label

  await page.getByText('Female').check();
 
});
