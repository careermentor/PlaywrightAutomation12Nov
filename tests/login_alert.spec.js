// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('validate login', async ({ page }) => {

test.setTimeout(60000); 

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  page.on('dialog', dialog => dialog.accept());

  await page.locator("//button[text()='Click for JS Confirm']").click();


 
});
