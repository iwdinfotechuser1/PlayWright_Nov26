const {test, expect} = require('@playwright/test');

test('Practice Form', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    const fileInput = page.locator('#uploadPicture');  
    await fileInput.setInputFiles('test-data/JavaScript with Palywright.txt');

    // Verify the uplaoded file
    await expect(fileInput).toHaveValue(/JavaScript with Palywright\.txt/);
    console.log('File uploaded successfully');

    });