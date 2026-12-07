const {test, expect} = require('@playwright/test');

test('Practice Form', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    // File Uploading path
    await page.locator('#uploadPicture').setInputFiles('test-data/JavaScript with Palywright.txt');
    // Verify the uplaoded file
    await expect(page.locator('#uploadPicture')).toHaveValue('JavaScript with Palywright.txt');

    });