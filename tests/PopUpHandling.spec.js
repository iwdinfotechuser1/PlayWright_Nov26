const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    await page.goto("https://demoqa.com/alerts");

    page.on('dialog', async dailog => {
        console.log('Dialog message:', dailog.message());
        expect(dailog.message()).toBe('You clicked a button')
        await dailog.accept();

    });

    await page.locator('#alertButton').click();

});

// page.on('dialog') -> 