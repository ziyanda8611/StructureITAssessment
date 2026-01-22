const { Before, After, BeforeAll, AfterAll } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const ScreenshotHelper = require('../src/utils/screenshotHelper');
const AllureHelper = require('../src/utils/allureHelper');

/**
 * Global hooks for Cucumber tests
 */

let globalBrowser;
let globalContext;

// Simple console logger for now
const logger = {
  info: (msg) => console.log(`[INFO] ${msg}`),
  error: (msg) => console.error(`[ERROR] ${msg}`),
  warn: (msg) => console.warn(`[WARN] ${msg}`)
};

let globalPage; // Add global page variable

/**
 * Handle popups, ads, and modal dialogs that might appear
 * @param {Page} page - Playwright page object
 */
async function handlePopupsAndAds(page) {
  try {
    logger.info('Checking for popups, ads, or modal dialogs...');
    
    // Common popup/ad selectors to look for and close
    const popupSelectors = [
      // Generic close buttons
      'button[aria-label="Close"]',
      'button[title="Close"]', 
      '[data-dismiss="modal"]',
      '[data-bs-dismiss="modal"]',
      '.close',
      '.btn-close',
      '.modal-close',
      
      // Ad-specific selectors
      '.ad-close',
      '.advertisement-close',
      '[id*="close"]',
      '[class*="close"]',
      '.close-button',
      '[aria-label="close"]',
      
      // Cookie banners
      'button:has-text("Accept")',
      'button:has-text("OK")',
      'button:has-text("Got it")',
      'button:has-text("Dismiss")',
      'button:has-text("Agree")',
      'button:has-text("Continue")',
      
      // Generic popup overlays
      '.popup',
      '.overlay',
      '.modal',
      '.dialog',
      '[role="dialog"]',
      '[role="alertdialog"]'
    ];
    
    // Check for each selector with a short timeout
    for (const selector of popupSelectors) {
      try {
        const element = page.locator(selector).first();
        if (await element.isVisible({ timeout: 1000 })) {
          await element.click({ timeout: 2000 });
          logger.info(`Closed popup/ad with selector: ${selector}`);
          await page.waitForTimeout(500); // Wait for popup to close
        }
      } catch (error) {
        // Ignore errors for individual selectors
      }
    }
    
    // Handle browser dialogs (alert, confirm, prompt)
    page.on('dialog', async dialog => {
      logger.info(`Handling dialog: ${dialog.message()}`);
      await dialog.accept();
    });
    
  } catch (error) {
    logger.warn(`Popup handling failed: ${error.message}`);
  }
}

// Global hooks that run once for entire test suite
BeforeAll({ timeout: 60000 }, async function() {
  logger.info('Starting test suite');
  
  // Use environment variables for configuration
  const headless = process.env.HEADLESS !== 'false'; // Default to true unless explicitly set to false
  const browserType = process.env.BROWSER || 'chromium';
  
  try {
    const browserOptions = {
      headless: headless,
      slowMo: 500,  // Slow down for better visibility in headed mode
      args: [
        '--start-maximized',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    };

    logger.info(`Launching ${browserType} browser...`);
    switch (browserType) {
      case 'firefox':
        globalBrowser = await firefox.launch(browserOptions);
        break;
      case 'webkit':
        globalBrowser = await webkit.launch(browserOptions);
        break;
      default:
        globalBrowser = await chromium.launch(browserOptions);
    }

    logger.info('Creating browser context...');
    // Create global context with maximized viewport
    globalContext = await globalBrowser.newContext({
      viewport: null, // Use full screen
      screenshot: { mode: 'only-on-failure', fullPage: true },
      ignoreHTTPSErrors: true
    });

    // Create single page for all scenarios
    logger.info('Creating single page for all test scenarios...');
    globalPage = await globalContext.newPage();
    
    // Maximize the browser window properly
    logger.info('Maximizing browser window...');
    await globalPage.setViewportSize({ width: 1920, height: 1080 });
    
    // Navigate to appropriate page based on test type
    // Check command line args or env vars to determine initial navigation
    const args = process.argv.join(' ');
    const isCarsTest = args.includes('@ui-cars') || args.includes('carsShowroom') || process.env.CARS_TEST;
    
    if (isCarsTest) {
      logger.info('Navigating directly to Cars page...');
      await globalPage.goto('https://practice.expandtesting.com/cars', { 
        waitUntil: 'domcontentloaded',
        timeout: 60000 
      });
      await globalPage.waitForTimeout(3000);
      logger.info(`Browser ${browserType} launched and navigated to Cars page successfully in ${headless ? 'headless' : 'headed'} mode`);
    } else {
      logger.info('Navigating directly to Web inputs form...');
      await globalPage.goto('https://practice.expandtesting.com/inputs', { 
        waitUntil: 'domcontentloaded',
        timeout: 60000 
      });
      await globalPage.waitForTimeout(3000);
      logger.info(`Browser ${browserType} launched and navigated to Web inputs form successfully in ${headless ? 'headless' : 'headed'} mode`);
    }
  } catch (error) {
    logger.error(`Failed to launch browser and navigate: ${error.message}`);
    throw error;
  }
});

// Cleanup global resources after all tests
AfterAll({ timeout: 30000 }, async function() {
  logger.info('Ending test suite');
  
  try {
    if (globalContext) {
      await globalContext.close();
      logger.info('Global context closed');
    }
    
    if (globalBrowser) {
      await globalBrowser.close();
      logger.info('Global browser closed');
    }
  } catch (error) {
    logger.error(`Failed to cleanup global resources: ${error.message}`);
  }
});

// Scenario hooks
Before({ timeout: 15000 }, async function(scenario) {
  if (!globalBrowser || !globalContext || !globalPage) {
    throw new Error('Global browser, context, or page not initialized');
  }
  
  // Reuse the same page for all scenarios
  this.page = globalPage;
  
  // Initialize page objects
  const { CarsPage } = require('../src/ui/pages/CarsPage');
  const { WebInputsPage } = require('../src/ui/pages/WebInputsPage');
  
  this.CarsPage = new CarsPage(this.page);
  this.WebInputsPage = new WebInputsPage(this.page);
  
  // Add environment info to Allure
  AllureHelper.addEnvironment('Browser', process.env.BROWSER || 'chromium');
  AllureHelper.addEnvironment('Headless', process.env.HEADLESS !== 'false' ? 'true' : 'false');
  
  // Determine if this is a cars-related UI scenario using scenario parameter
  const isCarsScenario = scenario.pickle.tags.some(tag => tag.name === '@ui-cars');

  const currentUrl = this.page.url();
  
  if (isCarsScenario) {
    AllureHelper.addEnvironment('URL', 'https://practice.expandtesting.com/cars');
    
    // Navigate to cars page if not already there
    if (!currentUrl.includes('/cars')) {
      logger.info('Navigating to cars page...');
      await this.page.goto('https://practice.expandtesting.com/cars', { 
        waitUntil: 'domcontentloaded',
        timeout: 30000 
      });
      await this.page.waitForTimeout(1000);
    }
  } else {
    AllureHelper.addEnvironment('URL', 'https://practice.expandtesting.com/inputs');
    
    // Navigate to inputs page if not already there
    if (!currentUrl.includes('/inputs')) {
      logger.info('Navigating to inputs page...');
      await this.page.goto('https://practice.expandtesting.com/inputs', { 
        waitUntil: 'domcontentloaded',
        timeout: 30000 
      });
      await this.page.waitForTimeout(1000);
    }
    
    // Clear any previous form data for inputs page
    try {
      const clearButton = this.page.locator('#btn-clear-inputs');
      if (await clearButton.isVisible()) {
        await clearButton.click();
        await this.page.waitForTimeout(500);
        logger.info('Form cleared for new scenario');
      }
    } catch (error) {
      logger.warn('Clear button not available, continuing with scenario');
    }
  }
  
  // Handle any popups that might have appeared
  await handlePopupsAndAds(this.page);
  
  // Take a screenshot at the start of each scenario
  const startScreenshot = await ScreenshotHelper.captureScreenshot(this.page, this.testCaseStarted?.pickle?.name || 'scenario', 'start');
  if (startScreenshot) {
    AllureHelper.attachScreenshot(startScreenshot, 'Scenario Start', this);
  }
  
  logger.info('Reusing page for scenario');
});

After({ timeout: 15000 }, async function(scenario) {
  try {
    const scenarioName = scenario.pickle?.name || 'scenario';
    
    // Take screenshot at the end of scenario
    const endScreenshot = await ScreenshotHelper.captureScreenshot(this.page, scenarioName, 'end');
    
    // Take screenshot on failure or success and attach to both Cucumber and Allure
    if (scenario.result.status === 'FAILED' && this.page) {
      const failureScreenshot = await ScreenshotHelper.captureScreenshot(this.page, scenarioName, 'failure');
      
      if (failureScreenshot) {
        // Attach to Cucumber report
        const screenshot = await this.page.screenshot({ fullPage: true });
        await this.attach(screenshot, 'image/png');
        
        // Attach to Allure report
        AllureHelper.attachScreenshot(failureScreenshot, 'Test Failure Screenshot', this);
      }
      
      AllureHelper.addSeverity('critical');
    } else if (scenario.result.status === 'PASSED' && endScreenshot) {
      AllureHelper.attachScreenshot(endScreenshot, 'Test Success Screenshot', this);
      AllureHelper.addSeverity('normal');
    }
    
    // Clear the form for the next scenario instead of closing page
    if (this.page && scenario.result.status !== 'FAILED') {
      try {
        const clearButton = this.page.locator('#btn-clear-inputs');
        if (await clearButton.isVisible()) {
          await clearButton.click();
          await this.page.waitForTimeout(500);
          logger.info('Form cleared after successful scenario');
        }
      } catch (error) {
        logger.warn('Could not clear form after scenario');
      }
    }
    
    logger.info('Scenario completed, form ready for next test');
  } catch (error) {
    logger.error(`Failed to cleanup scenario resources: ${error.message}`);
  }
});

// Export browser instances for use in step definitions
module.exports = { globalBrowser, globalContext, globalPage };