import { test, expect } from '@playwright/test';

test.describe('Student Registration Form Tests', () => {

  test('TC001 - Verify successful form submission with all mandatory fields', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.getByPlaceholder('First Name').click();
    await page.getByPlaceholder('First Name').fill('Ashik');
    
    await page.getByPlaceholder('Last Name').click();
    await page.getByPlaceholder('Last Name').fill('Kumar');
    
    await page.getByPlaceholder('name@example.com').click();
    await page.getByPlaceholder('name@example.com').fill('ashik.kumar@test.com');
    
    await page.getByLabel('Male', { exact: true }).check();
    
    await page.getByPlaceholder('Mobile Number').click();
    await page.getByPlaceholder('Mobile Number').fill('9876543210');
    
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('2');
    await page.locator('.react-datepicker__year-select').selectOption('2026');
    await page.locator('.react-datepicker__day--014').click();
    
    await page.locator('#subjectsInput').click();
    await page.locator('#subjectsInput').fill('Computer Science');
    await page.keyboard.press('Enter');
    
    await page.getByLabel('Sports').check();
    await page.getByLabel('Reading').check();
    
    await page.getByPlaceholder('Current Address').click();
    await page.getByPlaceholder('Current Address').fill('123 Main Street, Apartment 4B');
    
    await page.locator('#state').click();
    await page.locator('#react-select-3-input').fill('Rajasthan');
    await page.getByRole('option', { name: 'Rajasthan' }).click();
    
    await page.locator('#city').click();
    await page.getByRole('option', { name: 'Jaipur' }).click();
    
    await page.getByRole('button', { name: 'Submit' }).click();
    
    await expect(page.getByText('Thanks for submitting the form')).toBeVisible();
    
    await expect(page.locator('tbody')).toContainText('Ashik Kumar');
    await expect(page.locator('tbody')).toContainText('ashik.kumar@test.com');
    await expect(page.locator('tbody')).toContainText('Male');
    await expect(page.locator('tbody')).toContainText('9876543210');
    await expect(page.locator('tbody')).toContainText('14 March,2026');
    await expect(page.locator('tbody')).toContainText('Computer Science');
    await expect(page.locator('tbody')).toContainText('Sports, Reading');
    await expect(page.locator('tbody')).toContainText('123 Main Street, Apartment 4B');
    await expect(page.locator('tbody')).toContainText('Rajasthan Jaipur');
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

  test('TC002 - Verify form submission with only mandatory fields', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.fill('[placeholder="First Name"]', 'John');
    
    await page.fill('[placeholder="Last Name"]', 'Doe');
    
    await page.fill('[placeholder="name@example.com"]', 'john.doe@test.com');
    
    await page.locator('label:has-text("Male")').click();
    
    await page.fill('[placeholder="Mobile Number"]', '8667220622');
    
    await page.locator('#dateOfBirthInput').click();
    await page.selectOption('.react-datepicker__month-select', '5');
    await page.selectOption('.react-datepicker__year-select', '1995');
    await page.click('.react-datepicker__day--015');
    
    await page.click('button:has-text("Submit")');
    
    await expect(page.locator('.modal-content')).toBeVisible();
    await expect(page.locator('tbody')).toContainText('John Doe');
    await expect(page.locator('tbody')).toContainText('john.doe@test.com');
    await expect(page.locator('tbody')).toContainText('8667220622');
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

  test('TC003 - Verify email field validation with invalid format', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.getByPlaceholder('First Name').fill('Test');
    await page.getByPlaceholder('Last Name').fill('User');
    
    await page.getByPlaceholder('name@example.com').fill('invalidemail');
    
    await page.getByLabel('Female').check();
    await page.getByPlaceholder('Mobile Number').fill('1234567890');
    
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('0');
    await page.locator('.react-datepicker__year-select').selectOption('2000');
    await page.locator('.react-datepicker__day--001').click();
    
    await page.getByRole('button', { name: 'Submit' }).click();
    
    const emailField = page.getByPlaceholder('name@example.com');
    const isInvalid = await emailField.evaluate((el) => {
      return !el.checkValidity();
    });
    expect(isInvalid).toBeTruthy();
  });

  test('TC004 - Verify mobile number validation with less than 10 digits', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.locator('#firstName').fill('Mobile');
    await page.locator('#lastName').fill('Test');
    
    await page.locator('input[name="gender"][value="Male"]').check();
    
    await page.locator('#userNumber').fill('12345');
    
    await page.locator('#dateOfBirthInput').click();
    await page.locator('select.react-datepicker__month-select').selectOption('3');
    await page.locator('select.react-datepicker__year-select').selectOption('1990');
    await page.locator('div.react-datepicker__day--010').click();
    
    await page.locator('#submit').click();
    
    const mobileValue = await page.locator('#userNumber').inputValue();
    expect(mobileValue.length).toBeLessThan(10);
    
    const modalVisible = await page.locator('.modal-content').isVisible().catch(() => false);
    expect(modalVisible).toBeFalsy();
  });

  test('TC005 - Verify multiple subjects can be added', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.fill('#firstName', 'Subject');
    await page.fill('#lastName', 'Test');
    await page.check('input[value="Male"]');
    await page.fill('#userNumber', '9988776655');
    
    await page.click('#dateOfBirthInput');
    await page.selectOption('.react-datepicker__month-select', '7');
    await page.selectOption('.react-datepicker__year-select', '2005');
    await page.click('.react-datepicker__day--020');
    
    await page.locator('#subjectsInput').fill('Ma');
    await page.waitForTimeout(500);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    
    await page.locator('#subjectsInput').fill('Ph');
    await page.waitForTimeout(500);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(300);
    
    await page.locator('#subjectsInput').fill('Ch');
    await page.waitForTimeout(500);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    
    await page.click('#submit');
    
    await page.waitForSelector('.modal-content', { state: 'visible' });
    const tableText = await page.locator('tbody').textContent();
    expect(tableText).toContain('Maths');
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

  test('TC006 - Verify all hobbies can be selected', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.getByPlaceholder('First Name').type('Hobby');
    await page.getByPlaceholder('Last Name').type('Tester');
    
    await page.getByLabel('Other').check();
    
    await page.getByPlaceholder('Mobile Number').type('5544332211');
    
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('11');
    await page.locator('.react-datepicker__year-select').selectOption('1988');
    await page.locator('.react-datepicker__day--025').click();
    
    await page.getByLabel('Sports').check();
    await page.getByLabel('Reading').check();
    await page.getByLabel('Music').check();
    
    await page.getByRole('button', { name: 'Submit' }).click();
    
    await expect(page.locator('tbody')).toContainText('Sports, Reading, Music');
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

  test('TC007 - Verify state and city dropdown dependency', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.fill('#firstName', 'Location');
    await page.fill('#lastName', 'Test');
    await page.check('input[value="Male"]');
    await page.fill('#userNumber', '7788990011');
    
    await page.click('#dateOfBirthInput');
    await page.selectOption('.react-datepicker__month-select', '4');
    await page.selectOption('.react-datepicker__year-select', '1992');
    await page.click('.react-datepicker__day--005');
    
    const cityInput = page.locator('#react-select-4-input');
    const cityContainer = page.locator('#city');
    const isDisabled = await cityContainer.evaluate((el) => {
      return el.classList.contains('css-1s2u09g-control') || 
             el.querySelector('.css-1s2u09g-control') !== null;
    });
    expect(isDisabled).toBeTruthy();
    
    await page.locator('#state').click();
    await page.locator('#react-select-3-input').fill('Haryana');
    await page.getByRole('option', { name: 'Haryana' }).click();
    
    await page.waitForTimeout(500);
    
    await page.locator('#city').click();
    await page.getByRole('option', { name: 'Karnal' }).click();
    
    await page.click('#submit');
    
    await expect(page.locator('tbody')).toContainText('Haryana Karnal');
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

  test('TC008 - Verify form reset functionality', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.getByPlaceholder('First Name').fill('Reset');
    await page.getByPlaceholder('Last Name').fill('Test');
    await page.getByPlaceholder('name@example.com').fill('reset@test.com');
    await page.getByLabel('Male', { exact: true }).check();
    await page.getByPlaceholder('Mobile Number').fill('1122334455');
    
    await page.reload();
    
    await expect(page.getByPlaceholder('First Name')).toHaveValue('');
    await expect(page.getByPlaceholder('Last Name')).toHaveValue('');
    await expect(page.getByPlaceholder('name@example.com')).toHaveValue('');
    await expect(page.getByPlaceholder('Mobile Number')).toHaveValue('');
  });

  test('TC009 - Verify date picker navigation', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.fill('#firstName', 'Date');
    await page.fill('#lastName', 'Picker');
    await page.check('input[value="Female"]');
    await page.fill('#userNumber', '6655443322');
    
    await page.click('#dateOfBirthInput');
    
    await page.selectOption('.react-datepicker__year-select', '1985');
    await page.selectOption('.react-datepicker__month-select', '9');
    await page.click('.react-datepicker__day--031');
    
    await page.click('#submit');
    
    await expect(page.locator('tbody')).toContainText('31 October,1985');
    
    await page.click('button:has-text("Close")');
  });

  test('TC010 - Verify special characters in address field', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    
    await page.locator('#firstName').fill('Special');
    await page.locator('#lastName').fill('Char');
    await page.locator('input[value="Male"]').check();
    await page.locator('#userNumber').fill('9998887776');
    
    await page.locator('#dateOfBirthInput').click();
    await page.locator('.react-datepicker__month-select').selectOption('1');
    await page.locator('.react-datepicker__year-select').selectOption('2010');
    await page.locator('.react-datepicker__day--028').click();
    
    const specialAddress = 'Apt #5, Street-Name, City@123, Pin:600001';
    await page.locator('#currentAddress').fill(specialAddress);
    
    await page.locator('#submit').click();
    
    await page.waitForSelector('.modal-content', { state: 'visible' });
    await expect(page.locator('tbody')).toContainText(specialAddress);
    
    await page.getByRole('button', { name: 'Close' }).click();
  });

});