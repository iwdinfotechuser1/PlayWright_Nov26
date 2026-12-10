const { test, expect} = require('@playwright/test');
test('Keyword Events', async ({page}) =>{

    // 1. Browser launch
    await page.goto("https://demoqa.com/text-box");

    // Focus on Full Name
    const name = page.locator('#userName');
    await name.fill('Playwright Automation');
    
    await page.waitForTimeout(5000);
    await name.press('Enter');
    await page.waitForTimeout(5000);
    console.log("Keyboard Enter successfully");
    
});




