const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    // 1. Browser launch
    await page.goto("https://demoqa.com/buttons");
    // 2. Perform the Right click
    await page.locator('#rightClickBtn').click({button: 'right'});
    // 3. Verify confirm message
    await expect(page.locator('#rightClickMessage')).toHaveText('You have done a right click');


});

// click() -> Performs a mouse click
// button -> Specifies which mouse button to use
// 'right' -> Performs a right-click action