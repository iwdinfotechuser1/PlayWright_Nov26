const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    await page.goto("https://demoqa.com/auto-complete");

    const input = page.locator('#autoCompleteSingleInput');
    await input.fill('Red');

    const suggestion = page.locator('.auto-complete__option').filter({hasText: 'Red'});
    await expect(suggestion).toBeVisible();

    await suggestion.click();
    const valueVerify = page.locator('.auto-complete__single-value')
    await expect(valueVerify).toHaveValue('Red');

    console.log('Sigle Auto complete suggestion');

});
