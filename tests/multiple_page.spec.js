// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'node:dns';

test('validate multiple tab in same browser', async ({ browser }) => {
 
const context1 = await browser.newContext();
const page1 = await context1.newPage();

await page1.goto("https://www.mphasis.com/home.html");
console.log(await page1.title());

const [page2] = await Promise.all([context1.waitForEvent('page'),page1.locator("//a[text()='Careers']").click()]);
//await page2.waitForLoadState();
console.log(await page2.title());

});


test.skip('validate multiple website in same browser', async ({ browser }) => {
 
const context1 = await browser.newContext();
const page1 = await context1.newPage();

await page1.goto("https://mail.rediff.com/cgi-bin/login.cgi");

const page2 = await context1.newPage();

await page2.goto("https://www.mphasis.com/home.html");

});

test.skip('validate multiple website in two separate browser', async ({ browser }) => {
 
const context1 = await browser.newContext();
const page1 = await context1.newPage();

await page1.goto("https://mail.rediff.com/cgi-bin/login.cgi");

const context2 = await browser.newContext();
const page2 = await context2.newPage();

await page2.goto("https://www.mphasis.com/home.html");

});
