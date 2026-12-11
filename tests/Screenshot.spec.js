const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    await page.goto("https://demoqa.com/buttons");

    await page.screenshot({
        path: 'screenshot/fullpage.png',
        fullPage: true
    });

    // module.exports = {
    //     use: {
    //         screenshot: 'only-on-failure'
    //     }
    // }

});