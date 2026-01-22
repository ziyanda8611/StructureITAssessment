const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger.js');
const { endpoints } = require('../../config/endpoints.js');

/**
 * Base Page Object class that provides common functionality for all page objects
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright page instance
   */
  constructor(page) {
    this.page = page;
    this.timeout = 30000;
    this.endpoints = endpoints;
  }

  /**
   * Navigate to a specific URL or endpoint
   * @param {string} urlOrEndpoint - Full URL or endpoint path
   */
  async navigateTo(urlOrEndpoint) {
    try {
      // Check if it's a full URL or a relative endpoint
      const isFullUrl = urlOrEndpoint.startsWith('http');
      const targetUrl = isFullUrl ? urlOrEndpoint : urlOrEndpoint;
      
      await this.page.goto(targetUrl);
      logger.info(`Navigated to: ${targetUrl}`);
      await this.page.waitForLoadState('domcontentloaded');
    } catch (error) {
      logger.error(`Failed to navigate to ${urlOrEndpoint}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Navigate to a predefined endpoint
   * @param {string} endpointKey - Key from endpoints.web object
   */
  async navigateToEndpoint(endpointKey) {
    if (!this.endpoints.web[endpointKey]) {
      throw new Error(`Endpoint '${endpointKey}' not found in endpoints configuration`);
    }
    
    const endpoint = this.endpoints.web[endpointKey];
    await this.navigateTo(endpoint);
    logger.info(`Navigated to endpoint: ${endpointKey} (${endpoint})`);
  }

  /**
   * Wait for an element to be visible
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(selector, timeout = this.timeout) {
    try {
      await this.page.waitForSelector(selector, { state: 'visible', timeout });
      logger.info(`Element ${selector} is visible`);
    } catch (error) {
      logger.error(`Element ${selector} not visible within ${timeout}ms: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click on an element
   * @param {string} selector - Element selector
   */
  async clickElement(selector) {
    try {
      await this.waitForElement(selector);
      await this.page.click(selector);
      logger.info(`Clicked on element: ${selector}`);
    } catch (error) {
      logger.error(`Failed to click element ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Enter text into an input field
   * @param {string} selector - Element selector
   * @param {string} text - Text to enter
   * @param {boolean} clear - Whether to clear the field first
   */
  async enterText(selector, text, clear = true) {
    try {
      await this.waitForElement(selector);
      if (clear) {
        await this.page.fill(selector, '');
      }
      await this.page.type(selector, text);
      logger.info(`Entered text "${text}" into element: ${selector}`);
    } catch (error) {
      logger.error(`Failed to enter text into ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get text content from an element
   * @param {string} selector - Element selector
   * @returns {Promise<string>} Text content
   */
  async getElementText(selector) {
    try {
      await this.waitForElement(selector);
      const text = await this.page.textContent(selector);
      logger.info(`Got text "${text}" from element: ${selector}`);
      return text.trim();
    } catch (error) {
      logger.error(`Failed to get text from ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if an element is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>} True if visible
   */
  async isElementVisible(selector) {
    try {
      const element = this.page.locator(selector);
      const isVisible = await element.isVisible();
      logger.info(`Element ${selector} visibility: ${isVisible}`);
      return isVisible;
    } catch (error) {
      logger.error(`Failed to check visibility of ${selector}: ${error.message}`);
      return false;
    }
  }

  /**
   * Take a screenshot
   * @param {string} filename - Screenshot filename
   */
  async takeScreenshot(filename) {
    try {
      await this.page.screenshot({
        path: `reports/screenshots/${filename}`,
        fullPage: true
      });
      logger.info(`Screenshot saved: ${filename}`);
    } catch (error) {
      logger.error(`Failed to take screenshot: ${error.message}`);
    }
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    try {
      // Use domcontentloaded instead of networkidle for better reliability
      await this.page.waitForLoadState('domcontentloaded');
      logger.info('Page loaded completely');
    } catch (error) {
      logger.error(`Page load timeout: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    try {
      const title = await this.page.title();
      logger.info(`Page title: ${title}`);
      return title;
    } catch (error) {
      logger.error(`Failed to get page title: ${error.message}`);
      throw error;
    }
  }

  /**
   * Verify page title contains expected text
   * @param {string} expectedTitle - Expected title text
   */
  async verifyPageTitle(expectedTitle) {
    const actualTitle = await this.getPageTitle();
    expect(actualTitle).toContain(expectedTitle);
    logger.info(`Page title verification successful: ${actualTitle} contains ${expectedTitle}`);
  }

  /**
   * Scroll to an element
   * @param {string} selector - Element selector
   */
  async scrollToElement(selector) {
    try {
      await this.page.locator(selector).scrollIntoViewIfNeeded();
      logger.info(`Scrolled to element: ${selector}`);
    } catch (error) {
      logger.error(`Failed to scroll to element ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle JavaScript alerts/dialogs
   * @param {string} action - 'accept' or 'dismiss'
   * @param {string} text - Optional text for prompt dialogs
   */
  async handleDialog(action = 'accept', text = '') {
    this.page.on('dialog', async dialog => {
      try {
        logger.info(`Dialog type: ${dialog.type()}, message: ${dialog.message()}`);
        if (action === 'accept') {
          await dialog.accept(text);
        } else {
          await dialog.dismiss();
        }
        logger.info(`Dialog ${action}ed`);
      } catch (error) {
        logger.error(`Failed to handle dialog: ${error.message}`);
      }
    });
  }
}

module.exports = { BasePage };