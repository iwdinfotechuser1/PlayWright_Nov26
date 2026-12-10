const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    // 1. Browser launch
    await page.goto("https://demoqa.com/buttons");
    // 2. Perform the double click
    await page.locator('#doubleClickBtn').dblclick();
    // 3. Verify confirm message
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');

    await page.locator('#rightClickBtn').click({button: 'right'});

});

// dblclick() -> Performs two consecutive mouse clicks