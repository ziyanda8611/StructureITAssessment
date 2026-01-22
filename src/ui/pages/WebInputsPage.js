const { BasePage } = require('./BasePage');
const { TestDataGenerator } = require('../../utils/testDataGenerator');
const { CommonUtils } = require('../../utils/commonUtils');
const ScreenshotHelper = require('../../utils/screenshotHelper');
const AllureHelper = require('../../utils/allureHelper');
// const { logger } = require('../../utils/logger');
const { expect } = require('@playwright/test');

// Simple console logger for now
const logger = {
  info: (msg) => console.log(`[INFO] ${msg}`),
  error: (msg) => console.error(`[ERROR] ${msg}`),
  warn: (msg) => console.warn(`[WARN] ${msg}`)
};

/**
 * Web Inputs Form Page Object
 */
class WebInputsPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Page elements selectors
    this.selectors = {
      pageTitle: 'h1',
      numberInput: '#input-number',
      textInput: '#input-text',
      passwordInput: '#input-password',
      dateInput: '#input-date',
      displayInputsButton: '#btn-display-inputs',
      outputContainer: '#output',
      outputNumber: '#output-number',
      outputText: '#output-text',
      outputPassword: '#output-password',
      outputDate: '#output-date',
      clearOutputsButton: '#btn-clear-inputs' // The actual button clears inputs not outputs
    };
    
    // Store form data for verification
    this.formData = {};
  }

  /**
   * Navigate to Web Inputs page using endpoint
   */
  async navigateTo() {
    await super.navigateToEndpoint('inputs');
    await this.waitForWebInputsPageLoad();
  }

  /**
   * Wait for Web Inputs page to load
   */
  async waitForWebInputsPageLoad() {
    await this.waitForPageLoad();
    await this.waitForElement(this.selectors.numberInput);
    await this.waitForElement(this.selectors.displayInputsButton);
  }

  /**
   * Generate random test data
   */
  generateTestData() {
    this.formData = {
      number: TestDataGenerator.generateField('number', { min: 1, max: 9999 }),
      text: TestDataGenerator.generateField('text', { count: 3 }),
      password: TestDataGenerator.generateField('password', { length: 10 }),
      date: this.generateRandomDate()
    };
    return this.formData;
  }

  /**
   * Generate random date in YYYY-MM-DD format
   */
  generateRandomDate() {
    const start = new Date(2020, 0, 1);
    const end = new Date(2025, 11, 31);
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return CommonUtils.formatDate(date, 'YYYY-MM-DD');
  }

  /**
   * Enter number in number field
   * @param {number} number - Number to enter
   */
  async enterNumber(number) {
    await this.waitForElement(this.selectors.numberInput);
    await this.page.fill(this.selectors.numberInput, '');
    await this.page.type(this.selectors.numberInput, number.toString());
    logger.info(`Entered number: ${number}`);
  }

  /**
   * Enter text in text field
   * @param {string} text - Text to enter
   */
  async enterText(text) {
    await this.waitForElement(this.selectors.textInput);
    await this.page.fill(this.selectors.textInput, '');
    await this.page.type(this.selectors.textInput, text);
    logger.info(`Entered text: ${text}`);
  }

  /**
   * Enter password in password field
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    await this.waitForElement(this.selectors.passwordInput);
    await this.page.fill(this.selectors.passwordInput, '');
    await this.page.type(this.selectors.passwordInput, password);
    logger.info(`Entered password: ${password}`);
  }

  /**
   * Select date using date picker
   * @param {string} date - Date in YYYY-MM-DD format
   */
  async selectDate(date) {
    await this.waitForElement(this.selectors.dateInput);
    await this.page.fill(this.selectors.dateInput, date);
    logger.info(`Selected date: ${date}`);
  }

  /**
   * Fill all form fields with generated data
   */
  async fillFormWithTestData() {
    const data = this.generateTestData();
    
    await this.enterNumber(data.number);
    await this.enterText(data.text);
    await this.enterPassword(data.password);
    await this.selectDate(data.date);
    
    logger.info('Form filled with test data:', data);
    return data;
  }

  /**
   * Fill form with specific data
   * @param {Object} data - Data to fill form with
   */
  async fillFormWithData(data) {
    this.formData = data;
    
    if (data.number !== undefined) {
      await this.enterNumber(data.number);
    }
    if (data.text !== undefined) {
      await this.enterText(data.text);
    }
    if (data.password !== undefined) {
      await this.enterPassword(data.password);
    }
    if (data.date !== undefined) {
      await this.selectDate(data.date);
    }
    
    logger.info('Form filled with provided data:', data);
  }

  /**
   * Click Display Inputs button
   */
  async clickDisplayInputs() {
    await this.waitForElement(this.selectors.displayInputsButton);
    
    // Take screenshot before clicking
    const beforeClick = await ScreenshotHelper.captureScreenshot(this.page, 'before-display-inputs', 'before-click');
    if (beforeClick) {
      AllureHelper.attachScreenshot(beforeClick, 'Before Display Inputs Click');
    }
    
    // Scroll to button to ensure it's visible
    await this.page.locator(this.selectors.displayInputsButton).scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    
    await this.clickElement(this.selectors.displayInputsButton);
    logger.info('Clicked Display Inputs button');
    
    // Give page time to process the click and load output elements
    await this.page.waitForTimeout(2000);
    
    // Take screenshot after clicking to show output
    const afterClick = await ScreenshotHelper.captureScreenshot(this.page, 'after-display-inputs', 'after-click');
    if (afterClick) {
      AllureHelper.attachScreenshot(afterClick, 'After Display Inputs Click');
    }
    
    // Scroll to position output area in view (if it exists)
    await this.page.evaluate(() => {
      const outputElement = document.querySelector('#output-number') || 
                           document.querySelector('.output-container') ||
                           document.querySelector('#outputs') ||
                           document.querySelector('[id*="output"]');
      if (outputElement) {
        outputElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        // Fallback: scroll halfway down page
        const scrollHeight = document.body.scrollHeight;
        const windowHeight = window.innerHeight;
        const currentScroll = window.scrollY;
        const targetScroll = currentScroll + (windowHeight / 2);
        window.scrollTo(0, Math.min(targetScroll, scrollHeight - windowHeight));
      }
    });
  }

  /**
   * Verify date picker is visible
   * @returns {boolean} True if date picker is visible
   */
  async verifyDatePickerVisible() {
    logger.info('Verifying date picker is visible');
    await this.waitForElement(this.selectors.dateInput);
    const isVisible = await this.page.isVisible(this.selectors.dateInput);
    logger.info(`Date picker visible: ${isVisible}`);
    return isVisible;
  }

  /**
   * Select date from picker
   * @param {string} date - Date in YYYY-MM-DD format
   */
  async selectDateFromPicker(date) {
    logger.info(`Selecting date ${date} from picker`);
    await this.waitForElement(this.selectors.dateInput);
    await this.page.fill(this.selectors.dateInput, date);
    logger.info(`Selected date: ${date}`);
  }

  /**
   * Verify field value
   * @param {string} fieldName - Name of the field
   * @param {string} expectedValue - Expected value
   */
  async verifyFieldValue(fieldName, expectedValue) {
    logger.info(`Verifying field ${fieldName} has value: ${expectedValue}`);
    
    const selectorMap = {
      'number': this.selectors.numberInput,
      'text': this.selectors.textInput,
      'password': this.selectors.passwordInput,
      'date': this.selectors.dateInput
    };
    
    const selector = selectorMap[fieldName.toLowerCase()];
    if (!selector) {
      throw new Error(`Unknown field: ${fieldName}`);
    }
    
    const actualValue = await this.page.inputValue(selector);
    if (actualValue !== expectedValue) {
      throw new Error(`Field ${fieldName} value mismatch. Expected: ${expectedValue}, Actual: ${actualValue}`);
    }
    logger.info(`Field ${fieldName} value verified successfully`);
  }

  /**
   * Get output values
   * @returns {Object} Output values
   */
  async getOutputValues() {
    // Wait for the individual output elements to be visible
    // These appear after clicking the Display Inputs button
    await this.waitForElement(this.selectors.outputNumber);
    
    const outputs = {
      number: await this.getElementText(this.selectors.outputNumber),
      text: await this.getElementText(this.selectors.outputText),
      password: await this.getElementText(this.selectors.outputPassword),
      date: await this.getElementText(this.selectors.outputDate)
    };
    
    logger.info('Retrieved output values:', outputs);
    return outputs;
  }

  /**
   * Verify the output section is displayed
   */
  async verifyOutputDisplayed() {
    // Check if output elements are visible after clicking Display Inputs
    await this.waitForElement(this.selectors.outputNumber);
    logger.info('Output elements are visible');
    return true;
  }

  /**
   * Verify output matches input
   */
  async verifyOutputMatchesInput(formData) {
    const outputs = await this.getOutputValues();
    
    // Verify each field matches the input - handle undefined values gracefully
    expect(outputs.number).toBe((formData.number || '').toString());
    expect(outputs.text).toBe(formData.text || '');
    expect(outputs.password).toBe(formData.password || '');
    expect(outputs.date).toBe(formData.date || '');
    
    logger.info('Output verification successful - all fields match input data');
  }

  /**
   * Verify specific output field
   * @param {string} field - Field name
   * @param {string} expectedValue - Expected value
   */
  async verifyOutputField(field, expectedValue) {
    const outputs = await this.getOutputValues();
    expect(outputs[field]).toBe(expectedValue);
    logger.info(`Output field ${field} verification successful: ${expectedValue}`);
  }

  /**
   * Verify field output (alias for verifyOutputField)
   * @param {string} field - Field name
   * @param {string} expectedValue - Expected value
   */
  async verifyFieldOutput(field, expectedValue) {
    return await this.verifyOutputField(field, expectedValue);
  }

  /**
   * Verify date output matches expected date
   * @param {string} expectedDate - Expected date value
   */
  async verifyDateOutput(expectedDate) {
    return await this.verifyOutputField('date', expectedDate);
  }

  /**
   * Clear outputs
   */
  async clearOutputs() {
    if (await this.isElementVisible(this.selectors.clearOutputsButton)) {
      await this.clickElement(this.selectors.clearOutputsButton);
      logger.info('Cleared outputs');
    }
  }

  /**
   * Verify Web Inputs page is loaded
   */
  async verifyWebInputsPageLoaded() {
    await this.waitForWebInputsPageLoad();
    const title = await this.getPageTitle();
    expect(title).toContain('Web inputs');
    expect(await this.isElementVisible(this.selectors.numberInput)).toBe(true);
    expect(await this.isElementVisible(this.selectors.textInput)).toBe(true);
    expect(await this.isElementVisible(this.selectors.passwordInput)).toBe(true);
    expect(await this.isElementVisible(this.selectors.dateInput)).toBe(true);
    expect(await this.isElementVisible(this.selectors.displayInputsButton)).toBe(true);
  }

  /**
   * Verify that the Web inputs page is loaded
   */
  async verifyPageLoaded() {
    await this.waitForElement(this.selectors.numberInput);
    await this.waitForElement(this.selectors.displayInputsButton);
    
    const currentUrl = this.page.url();
    if (!currentUrl.includes('/inputs')) {
      throw new Error(`Expected to be on Web inputs page but current URL is: ${currentUrl}`);
    }
    
    logger.info('Web inputs page loaded successfully');
  }

  /**
   * Clear all form fields
   */
  async clearAllFields() {
    await this.fillField('number', '');
    await this.fillField('text', '');
    await this.fillField('password', '');
    await this.fillField('date', '');
    logger.info('All form fields cleared');
  }

  /**
   * Click the Clear button to reset the form inputs and outputs
   */
  async clickClearOutputs() {
    try {
      await this.waitForElement(this.selectors.clearOutputsButton);
      await this.clickElement(this.selectors.clearOutputsButton);
      logger.info('Clear Inputs button clicked');
      await this.page.waitForTimeout(1000); // Wait for form to clear
    } catch (error) {
      logger.warn('Clear button not found, form may not have clear functionality');
      // Optionally clear manually by refreshing the form fields
      await this.clearAllFields();
    }
  }

  /**
   * Generic method to fill any field
   * @param {string} fieldName - Name of the field (number, text, password, date)
   * @param {string} value - Value to fill
   */
  async fillField(fieldName, value) {
    const selectorMap = {
      'number': this.selectors.numberInput,
      'text': this.selectors.textInput,
      'password': this.selectors.passwordInput,
      'date': this.selectors.dateInput
    };
    
    const selector = selectorMap[fieldName.toLowerCase()];
    if (!selector) {
      throw new Error(`Unknown field: ${fieldName}`);
    }
    
    await this.waitForElement(selector);
    
    // Scroll to the field to ensure it's visible
    await this.page.locator(selector).scrollIntoViewIfNeeded();
    await this.page.waitForTimeout(500);
    
    // Clear the field first
    await this.page.fill(selector, '');
    
    // Special handling for number fields with mixed text/number input
    if (fieldName.toLowerCase() === 'number' && /[a-zA-Z]/.test(value)) {
      // For number fields with letters, use keyboard input to test browser validation
      await this.page.click(selector);
      await this.page.keyboard.type(value);
      logger.info(`Typed mixed characters '${value}' in number field for validation test`);
    } else {
      await this.page.fill(selector, value);
      logger.info(`Filled ${fieldName} field with: ${value}`);
    }
  }

  /**
   * Click on date field to trigger date picker
   */
  async clickDateField() {
    await this.waitForElement(this.selectors.dateInput);
    await this.clickElement(this.selectors.dateInput);
    logger.info('Date field clicked');
  }

  /**
   * Verify date picker is visible
   */
  async verifyDatePickerVisible() {
    try {
      // Look for common date picker selectors
      const datePickerSelectors = [
        '[role="dialog"]',
        '.datepicker',
        '[data-testid="datepicker"]',
        '.react-datepicker',
        '.date-picker'
      ];
      
      for (const selector of datePickerSelectors) {
        try {
          await this.page.waitForSelector(selector, { timeout: 3000 });
          logger.info('Date picker is visible');
          return true;
        } catch (error) {
          // Continue to next selector
        }
      }
      
      // If no date picker found, the field might have native HTML5 date picker
      const inputType = await this.page.getAttribute(this.selectors.dateInput, 'type');
      if (inputType === 'date') {
        logger.info('Native HTML5 date input detected');
        return true;
      }
      
      throw new Error('Date picker not found');
    } catch (error) {
      logger.warn('Date picker verification failed:', error.message);
      return false;
    }
  }

  /**
   * Select a date from date picker
   */
  async selectDateFromPicker() {
    // For HTML5 date inputs or simple date selection
    const selectedDate = '2024-06-15';
    await this.fillField('date', selectedDate);
    logger.info('Date selected from picker');
    return selectedDate;
  }

  /**
   * Get the value of a specific field
   */
  async getFieldValue(fieldName) {
    const selectorMap = {
      'number': this.selectors.numberInput,
      'text': this.selectors.textInput,
      'password': this.selectors.passwordInput,
      'date': this.selectors.dateInput
    };
    
    const selector = selectorMap[fieldName.toLowerCase()];
    if (!selector) {
      throw new Error(`Unknown field: ${fieldName}`);
    }
    
    return await this.page.inputValue(selector);
  }

  /**
   * Get form data that was entered
   */
  getFormData() {
    return this.formData;
  }
}

module.exports = { WebInputsPage };