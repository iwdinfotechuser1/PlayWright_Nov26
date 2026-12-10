const { test, expect} = require('@playwright/test');
test('Keyword Events', async ({page}) =>{

    // 1. Browser launch
    await page.goto("https://demoqa.com/text-box");
    // Focus on Full Name
    await page.locator('#userName').click();
    // Enter Name
    await page.keyboard.type('Dev Tester');
    // Press Tab
    await page.keyboard.press('Tab');

    // Verify
    await expect(page.locator('#userEmail')).toBeFocused();

});




