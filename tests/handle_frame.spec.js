// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('Handle Frames', async ({ page }) => {

test.setTimeout(60000); 

  await page.goto("https://demoqa.com/frames");


  console.log(await page.locator("//h1[text()='Frames']").textContent());

  //console.log(await page.locator("//h1[text()='This is a sample page']]").textContent());

  console.log(await page.frameLocator("#frame1").locator("//h1[text()='This is a sample page']").textContent());



 
});
