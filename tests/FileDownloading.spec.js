const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

    const fs = require('fs');    // fs -> File System (module) provided by node.js

    await page.goto('https://demoqa.com/upload-download');

    // Wait for download file
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    const download = await downloadPromise;
    const fileName = download.suggestedFilename();
    console.log('Download File:', fileName);

    const filePath = './downloads/' +fileName;
    await download.saveAs(filePath);

    const fileExists = fs.existsSync(filePath);
    expect(fileExists).toBeTruthy();

    const stats = fs.statSync(filePath);
    expect(stats.size).toBeGreaterThan(0);

    console.log('File downloaded & Verified Successfully');

});