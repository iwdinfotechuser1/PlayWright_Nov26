// Specification = expected behaviour 
// Basic structure of a Playwright test case
// import {test, expect} from '@playwright/test';
const { test, expect} = require('@playwright/test');

test ('Browser Launch', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/');
});

// test -> used to create & define a test case
// expect -> used to validate the expected result(assertions)
// require('@playwright/test'); -> loads the playwright test module 
// require() -> function 

// const playwright = require('@playwright/test');
// const test = playwright.test;
// const expect = playwright.expect;

// test() - function -> it is a playwright function used to define test case
// async -> it is define asynchronus function also it will allow us to use await
// { page } -> built-in playwright test fixture

// npx -> Node Package Execute