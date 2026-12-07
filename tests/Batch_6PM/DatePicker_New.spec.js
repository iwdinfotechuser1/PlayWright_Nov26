const {test, expect} = require('@playwright/test');

test('Practice Form', async ({ page }) => {

    await page.goto('https://demoqa.com/automation-practice-form');

    const datePicker = page.locator('#dateOfBirthInput');
    await datePicker.click();

    // Select Month
    await page.locator('.react-datepicker__month-select').selectOption('7');
    // Select Year
    await page.locator('.react-datepicker__year-select').selectOption('1995');
    // Select Date
    await page.locator('.react-datepicker__day--015').click();

    await expect(datePicker).toHaveValue('15 Aug 1995');

    });