const { test, expect} = require('@playwright/test');
test('Google Suggestions', async ({page}) =>{

    await page.goto("https://www.google.com/");

    const searchBox = page.locator('textarea[id="ti6dpd"]');
    await searchBox.fill('India');

    const suggestionList = page.locator('[role="listbox"]:visible');
    await expect(suggestionList).toBeVisible();

    const suggestion = suggestionList.locator('li')
        .filter({hasText: /India/i })
        .first();

    await expect(suggestion).toBeVisible();

    console.log("Selected suggestion: ", await suggestion.innerText());
    await suggestion.click();

    await expect(page).toHaveURL(/search/);
    
});
