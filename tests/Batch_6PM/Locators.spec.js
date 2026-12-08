const { test, expect } = require('@playwright/test');

test('Locators', async ({ page }) => {

    // step 1: 
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    // 1. getByRole()
    // await page.getByRole('textbox', {name: 'Username'}).fill('Admin');
    // await page.getByRole('textbox', {name: 'Password'}).fill('admin123');
    // await page.getByRole('button', {name: 'Login'}).click();

    // 2. getByPlaceholder
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', {name: 'Login'}).click();

    // Validation
    await expect(page).toHaveTitle(/OrangeHRM/);

    // // 3. getByLable
    // await page.getByLabel('Username').fill('Admin');

    // // 4. getByText()
    // await page.getByText('Forgot your password? ').click();


    // https://demoqa.com/upload-download
    // https://demoqa.com/buttons
    // https://demoqa.com/menu

    

});