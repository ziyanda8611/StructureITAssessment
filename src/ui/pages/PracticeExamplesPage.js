const { BasePage } = require('./BasePage');
const { logger } = require('../../utils/logger');
const { expect } = require('@playwright/test');

/**
 * Practice Examples Page Object
 */
class PracticeExamplesPage extends BasePage {
  constructor(page) {
    super(page);
    
    // Page elements selectors
    this.selectors = {
      pageTitle: 'h1',
      webInputsCard: '.card:has(.card-title:text("Web inputs"))',
      webInputsTitle: '.card-title:text("Web inputs")',
      webInputsTryItButton: '.card:has(.card-title:text("Web inputs")) .btn-primary',
      allCards: '.card',
      cardTitles: '.card-title'
    };
  }

  /**
   * Wait for examples page to load
   */
  async waitForExamplesPageLoad() {
    await this.waitForPageLoad();
    await this.waitForElement(this.selectors.pageTitle);
  }

  /**
   * Click on Web inputs "Try it out" button
   */
  async clickWebInputsTryItOut() {
    // Wait for the examples section to be visible
    await this.page.waitForSelector('#examples', { timeout: 10000 });
    
    // Find the first "Try it out" button which should be for Web inputs
    const webInputsTryItButton = this.page.locator('a[href="/inputs"]').first();
    await webInputsTryItButton.waitFor({ state: 'visible' });
    await webInputsTryItButton.click();
    
    logger.info('Clicked on Web inputs "Try it out" button');
  }

  /**
   * Verify examples page is loaded
   */
  async verifyExamplesPageLoaded() {
    await this.waitForExamplesPageLoad();
    const title = await this.getPageTitle();
    expect(title).toContain('Examples');
  }

  /**
   * Verify Web inputs card is visible
   */
  async verifyWebInputsCardVisible() {
    const webInputsCard = this.page.locator('.card').filter({ hasText: 'Web inputs' });
    expect(await webInputsCard.isVisible()).toBe(true);
    logger.info('Web inputs card is visible');
  }
}

module.exports = { PracticeExamplesPage };