const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

/**
 * Practice Expand Testing Home Page Object
 */
class PracticeHomePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Page elements selectors
    this.selectors = {
      demosMenu: 'a[data-bs-toggle="dropdown"]',
      demosMenuButton: 'a[data-bs-toggle="dropdown"]',
      examplesDropdownOption: '.dropdown-item[href="/#examples"]',
      dropdownMenu: '.dropdown-menu',
      pageTitle: 'h1',
      navigationBar: '.navbar'
    };
  }

  /**
   * Navigate to practice home page (default method)
   */
  async navigateTo() {
    await super.navigateTo('https://practice.expandtesting.com');
    await this.waitForPageLoad();
  }

  /**
   * Navigate to practice home page
   */
  async navigateToHomePage() {
    await this.navigateTo('https://practice.expandtesting.com/cars');
    await this.waitForPageLoad();
  }

  /**
   * Click on Demos menu
   */
  async clickDemosMenu() {
    await this.waitForElement(this.selectors.demosMenuButton);
    await this.clickElement(this.selectors.demosMenuButton);
    await this.waitForElement(this.selectors.dropdownMenu);
  }

  /**
   * Select Examples from dropdown
   */
  async selectExamples() {
    await this.waitForElement(this.selectors.examplesDropdownOption);
    await this.clickElement(this.selectors.examplesDropdownOption);
  }

  /**
   * Navigate to Examples page via menu
   */
  async navigateToExamples() {
    await this.clickDemosMenu();
    await this.selectExamples();
  }

  /**
   * Verify home page is loaded
   */
  async verifyHomePageLoaded() {
    await this.waitForElement(this.selectors.navigationBar);
    expect(await this.isElementVisible(this.selectors.demosMenuButton)).toBe(true);
  }
}

module.exports = { PracticeHomePage };