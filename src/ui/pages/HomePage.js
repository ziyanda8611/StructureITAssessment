const { BasePage } = require('./BasePage');
const { expect } = require('@playwright/test');

/**
 * Home Page Object class
 */
class HomePage extends BasePage {
  constructor(page) {
    super(page);
    
    // Page elements selectors
    this.selectors = {
      header: '.header',
      navigation: '.main-nav',
      welcomeMessage: '[data-testid="welcome-message"]',
      userMenu: '.user-menu',
      logoutButton: '[data-testid="logout-button"]',
      profileLink: 'a[href*="profile"]',
      settingsLink: 'a[href*="settings"]',
      dashboardContent: '.dashboard-content',
      searchBox: '#search-input',
      searchButton: '[data-testid="search-button"]',
      notificationBell: '.notification-bell',
      notificationCount: '.notification-count'
    };
  }

  /**
   * Navigate to home page
   */
  async navigateToHome() {
    await this.navigateTo('/');
    await this.waitForElement(this.selectors.header);
  }

  /**
   * Get welcome message text
   * @returns {Promise<string>} Welcome message
   */
  async getWelcomeMessage() {
    return await this.getElementText(this.selectors.welcomeMessage);
  }

  /**
   * Click user menu
   */
  async clickUserMenu() {
    await this.clickElement(this.selectors.userMenu);
  }

  /**
   * Click logout button
   */
  async logout() {
    await this.clickUserMenu();
    await this.clickElement(this.selectors.logoutButton);
  }

  /**
   * Navigate to profile page
   */
  async navigateToProfile() {
    await this.clickUserMenu();
    await this.clickElement(this.selectors.profileLink);
  }

  /**
   * Navigate to settings page
   */
  async navigateToSettings() {
    await this.clickUserMenu();
    await this.clickElement(this.selectors.settingsLink);
  }

  /**
   * Perform search
   * @param {string} searchTerm - Term to search for
   */
  async search(searchTerm) {
    await this.enterText(this.selectors.searchBox, searchTerm);
    await this.clickElement(this.selectors.searchButton);
  }

  /**
   * Get notification count
   * @returns {Promise<number>} Number of notifications
   */
  async getNotificationCount() {
    if (await this.isElementVisible(this.selectors.notificationCount)) {
      const countText = await this.getElementText(this.selectors.notificationCount);
      return parseInt(countText) || 0;
    }
    return 0;
  }

  /**
   * Click notification bell
   */
  async clickNotifications() {
    await this.clickElement(this.selectors.notificationBell);
  }

  /**
   * Verify home page is loaded
   */
  async verifyHomePageLoaded() {
    await this.verifyPageTitle('Dashboard');
    expect(await this.isElementVisible(this.selectors.header)).toBe(true);
    expect(await this.isElementVisible(this.selectors.navigation)).toBe(true);
    expect(await this.isElementVisible(this.selectors.dashboardContent)).toBe(true);
  }

  /**
   * Verify user is logged in
   * @param {string} expectedUsername - Expected username in welcome message
   */
  async verifyUserLoggedIn(expectedUsername) {
    const welcomeMessage = await this.getWelcomeMessage();
    expect(welcomeMessage).toContain(expectedUsername);
    expect(await this.isElementVisible(this.selectors.userMenu)).toBe(true);
  }
}

module.exports = { HomePage };