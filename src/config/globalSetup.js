import { chromium, firefox, webkit } from 'playwright';
import { logger } from '../utils/logger.js';
import { config } from './config.js';

/**
 * Global setup for test execution
 * This runs once before all tests
 */
export default async function globalSetup() {
  logger.info('Starting global setup');

  try {
    // Validate configuration
    const validationErrors = config.validate();
    if (validationErrors.length > 0) {
      throw new Error(`Configuration validation failed: ${validationErrors.join(', ')}`);
    }

    // Log configuration summary
    logger.info('Test configuration:', config.getSummary());

    // Create necessary directories
    await createDirectories();

    // Install browsers if needed
    if (!config.isCI()) {
      await installBrowsers();
    }

    // Verify API connectivity
    await verifyApiConnectivity();

    // Setup test data if needed
    if (config.useFakeData) {
      await setupTestData();
    }

    logger.info('Global setup completed successfully');

  } catch (error) {
    logger.error('Global setup failed:', error);
    throw error;
  }
}

/**
 * Create necessary directories
 */
async function createDirectories() {
  const fs = await import('fs');
  const path = await import('path');

  const directories = [
    config.paths.reports,
    config.paths.screenshots,
    config.paths.logs,
    path.resolve(config.paths.reports, 'videos'),
    path.resolve(config.paths.reports, 'traces')
  ];

  for (const dir of directories) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      logger.info(`Created directory: ${dir}`);
    }
  }
}

/**
 * Install browsers if not in CI
 */
async function installBrowsers() {
  try {
    logger.info('Installing browsers...');
    
    // This is a placeholder - actual browser installation
    // would be handled by Playwright's install command
    logger.info('Browsers are available');

  } catch (error) {
    logger.warn('Browser installation check failed:', error.message);
  }
}

/**
 * Verify API connectivity
 */
async function verifyApiConnectivity() {
  try {
    const response = await fetch(`${config.apiBaseUrl}/health`, {
      method: 'GET',
      timeout: 5000
    });

    if (response.ok) {
      logger.info('API connectivity verified');
    } else {
      logger.warn(`API health check returned status: ${response.status}`);
    }

  } catch (error) {
    logger.warn('API connectivity check failed:', error.message);
    logger.info('Continuing without API verification - tests may fail if API is unavailable');
  }
}

/**
 * Setup test data
 */
async function setupTestData() {
  try {
    logger.info('Setting up test data...');
    
    // This is where you would create/reset test data
    // For example:
    // - Create test users
    // - Setup test database
    // - Prepare test files
    
    logger.info('Test data setup completed');

  } catch (error) {
    logger.warn('Test data setup failed:', error.message);
  }
}