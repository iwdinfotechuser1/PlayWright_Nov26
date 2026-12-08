const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

    const fs = require('fs');

    await page.goto('https://demoqa.com/upload-download');

    // Wait for download file
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    const download = await downloadPromise;
    const fileName = download.suggestedFilename();
    console.log('Download File:', fileName);

    const path = require('path');

    const downloadFolder = path.resolve('downloads');
    fs.mkdirSync(downloadFolder, {recursive: true});

    const filepath = path.join(downloadFolder, fileName);
    await download.saveAs(filepath);

    expect(fs.existsSync(filepath)).toBeTruthy();
    const stats = fs.statSync(filepath);
    expect(stats.size).toBeGreaterThan(0);
    console.log('File downloaded & verified');

});