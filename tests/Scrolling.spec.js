const { test, expect} = require('@playwright/test');
test('Double click test', async ({page}) =>{

    await page.goto("https://demoqa.com/buttons");
    await page.waitForTimeout(5000);
    await page.evaluate(() => {
        window.scrollTo(0,500);
    });

    // Locate the button
    const button = page.locator('#doubleClickBtn');

    await button.scrollIntoViewIfNeeded();
    await expect(button).toBeVisible();

    await button.dblclick();

    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
    await page.waitForTimeout(5000);

    await page.mouse.wheel(0, 500);
    // First value: Horizontal scroll
    // Second value: Vertical scroll
    // Positive scroll: Scroll down
    // Negative scroll: Up.

});

// scrollIntoViewIfNeeded() --> Brings the element into view if required.
// toBeVisible -> Verifies that the element is visible
