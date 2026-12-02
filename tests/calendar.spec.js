// @ts-check
import { test, expect } from '@playwright/test';

test('text based calendar', async ({ page }) => {
  await page.goto('https://practice-automation.com/calendars/');

  await page.locator("//input[contains(@name,'selectorenteradate')]").fill("2008-04-04");

  await page.locator("//button[contains(@aria-label,'Fri Apr 04 2008')]").click();  
 
});

test.only('icon based calendar', async ({ page }) => {
  await page.goto('https://www.agoda.com/');

  await page.locator("[data-selenium='checkInTexttt']").click();

  await page.locator("[data-selenium-date='2026-12-02']").click();  

  await page.locator("[data-selenium-date='2026-12-04']").click();  
 
});
