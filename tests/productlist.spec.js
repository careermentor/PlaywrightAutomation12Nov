// @ts-check
import { test, expect } from '@playwright/test';

test('validate list of products', async ({ page }) => {
  

      // Step 1: Navigate to the application
    await page.goto('https://www.saucedemo.com/');

    // Step 2: Enter Username
    await page.locator('#user-name').fill('standard_user');

    // Step 3: Enter Password
    await page.locator('#password').fill('secret_sauce');

    // Step 4: Click Login button
    await page.locator('#login-button').click();

    //const product_list = await page.locator("[class='inventory_item_name ']").all();

    //await product_list[2].click();

    // console.log(await product_list[2].textContent())

    const product_list_count = await page.locator("[class='inventory_item_name ']").count();

    console.log(product_list_count)

    const product_list_names = await page.locator("[class='inventory_item_name ']").allTextContents();

    console.log(product_list_names)

    

    

    
   
 
});
