const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config();

/**
 * Configuration class to manage all application settings
 */
class Config {
  constructor() {
    this.loadConfiguration();
  }

  loadConfiguration() {
    // Application URLs
    this.baseUrl = process.env.BASE_URL || 'http://localhost:3000';
    this.apiBaseUrl = process.env.API_BASE_URL || 'http://localhost:3001';

    // Browser Configuration
    this.browser = process.env.BROWSER || 'chromium';
    this.headless = process.env.HEADLESS !== 'false';
    this.slowMo = parseInt(process.env.SLOW_MO) || 0;
    this.viewport = {
      width: parseInt(process.env.VIEWPORT_WIDTH) || 1920,
      height: parseInt(process.env.VIEWPORT_HEIGHT) || 1080
    };

    // Test Configuration
    this.timeout = parseInt(process.env.TIMEOUT) || 30000;
    this.testTimeout = parseInt(process.env.TEST_TIMEOUT) || 60000;
    this.retryCount = parseInt(process.env.RETRY_COUNT) || 1;
    this.parallelWorkers = parseInt(process.env.PARALLEL_WORKERS) || 1;
    this.maxFailures = parseInt(process.env.MAX_FAILURES) || 5;

    // Logging
    this.logLevel = process.env.LOG_LEVEL || 'info';
    this.logToFile = process.env.LOG_TO_FILE === 'true';
    this.logDir = process.env.LOG_DIR || 'reports/logs';

    // Screenshot and Video
    this.screenshotOnFailure = process.env.SCREENSHOT_ON_FAILURE === 'true';
    this.videoOnFailure = process.env.VIDEO_ON_FAILURE === 'true';
    this.traceOnRetry = process.env.TRACE_ON_RETRY === 'true';

    // API Configuration
    this.apiTimeout = parseInt(process.env.API_TIMEOUT) || 60000; // Increased from 30s to 60s
    this.apiRetryCount = parseInt(process.env.API_RETRY_COUNT) || 3;
    this.requestTimeout = parseInt(process.env.REQUEST_TIMEOUT) || 20000; // Increased from 10s to 20s

    // Authentication
    this.defaultUser = {
      email: process.env.DEFAULT_USER_EMAIL || 'testuser@example.com',
      password: process.env.DEFAULT_USER_PASSWORD || 'password123'
    };
    this.adminUser = {
      email: process.env.ADMIN_EMAIL || 'admin@example.com',
      password: process.env.ADMIN_PASSWORD || 'admin123'
    };

    // Database
    this.database = {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 5432,
      name: process.env.DB_NAME || 'test_db',
      user: process.env.DB_USER || 'test_user',
      password: process.env.DB_PASSWORD || 'test_password'
    };

    // Test Data
    this.useFakeData = process.env.USE_FAKE_DATA === 'true';
    this.cleanupTestData = process.env.CLEANUP_TEST_DATA === 'true';

    // Reporting
    this.reporting = {
      generateHtmlReport: process.env.GENERATE_HTML_REPORT === 'true',
      generateJsonReport: process.env.GENERATE_JSON_REPORT === 'true',
      generateJunitReport: process.env.GENERATE_JUNIT_REPORT === 'true',
      uploadReports: process.env.UPLOAD_REPORTS === 'true'
    };

    // CI/CD
    this.ci = process.env.CI === 'true';
    this.buildNumber = process.env.BUILD_NUMBER || '';
    this.buildUrl = process.env.BUILD_URL || '';

    // External Services
    this.slackWebhookUrl = process.env.SLACK_WEBHOOK_URL || '';
    this.emailNotifications = process.env.EMAIL_NOTIFICATIONS === 'true';

    // Performance Testing
    this.performanceThresholdMs = parseInt(process.env.PERFORMANCE_THRESHOLD_MS) || 5000;
    this.loadTestingEnabled = process.env.LOAD_TESTING_ENABLED === 'true';

    // Feature Flags
    this.features = {
      enableApiTests: process.env.ENABLE_API_TESTS === 'true',
      enableUiTests: process.env.ENABLE_UI_TESTS === 'true',
      enableMobileTests: process.env.ENABLE_MOBILE_TESTS === 'true',
      enableAccessibilityTests: process.env.ENABLE_ACCESSIBILITY_TESTS === 'true'
    };

    // Security Testing
    this.security = {
      scansEnabled: process.env.SECURITY_SCANS_ENABLED === 'true',
      owaspZapEnabled: process.env.OWASP_ZAP_ENABLED === 'true'
    };

    // Monitoring
    this.monitoring = {
      healthCheckEnabled: process.env.HEALTH_CHECK_ENABLED === 'true',
      metricsCollection: process.env.METRICS_COLLECTION === 'true'
    };

    // Paths
    this.paths = {
      root: process.cwd(),
      features: path.resolve(process.cwd(), 'features'),
      reports: path.resolve(process.cwd(), 'reports'),
      screenshots: path.resolve(process.cwd(), 'reports', 'screenshots'),
      logs: path.resolve(process.cwd(), this.logDir),
      testData: path.resolve(process.cwd(), 'test-data')
    };
  }

  /**
   * Get environment-specific configuration
   * @param {string} environment - Environment name
   * @returns {Object} Environment configuration
   */
  getEnvironmentConfig(environment = 'dev') {
    const configs = {
      dev: {
        baseUrl: 'http://localhost:3000',
        apiBaseUrl: 'http://localhost:3001',
        headless: false,
        logLevel: 'debug'
      },
      test: {
        baseUrl: 'https://test.example.com',
        apiBaseUrl: 'https://api-test.example.com',
        headless: true,
        logLevel: 'info'
      },
      staging: {
        baseUrl: 'https://staging.example.com',
        apiBaseUrl: 'https://api-staging.example.com',
        headless: true,
        logLevel: 'info'
      },
      prod: {
        baseUrl: 'https://example.com',
        apiBaseUrl: 'https://api.example.com',
        headless: true,
        logLevel: 'warn'
      }
    };

    return configs[environment] || configs.dev;
  }

  /**
   * Get browser configuration
   * @returns {Object} Browser configuration
   */
  getBrowserConfig() {
    return {
      type: this.browser,
      headless: this.headless,
      slowMo: this.slowMo,
      viewport: this.viewport,
      timeout: this.timeout,
      screenshotOnFailure: this.screenshotOnFailure,
      videoOnFailure: this.videoOnFailure,
      traceOnRetry: this.traceOnRetry
    };
  }

  /**
   * Get API configuration
   * @returns {Object} API configuration
   */
  getApiConfig() {
    return {
      baseURL: this.apiBaseUrl,
      timeout: this.apiTimeout,
      retryCount: this.apiRetryCount,
      requestTimeout: this.requestTimeout
    };
  }

  /**
   * Get test configuration
   * @returns {Object} Test configuration
   */
  getTestConfig() {
    return {
      timeout: this.testTimeout,
      retryCount: this.retryCount,
      parallelWorkers: this.parallelWorkers,
      maxFailures: this.maxFailures,
      useFakeData: this.useFakeData,
      cleanupTestData: this.cleanupTestData
    };
  }

  /**
   * Validate configuration
   * @returns {Array} Array of validation errors
   */
  validate() {
    const errors = [];

    if (!this.baseUrl) {
      errors.push('Base URL is required');
    }

    if (!this.apiBaseUrl) {
      errors.push('API Base URL is required');
    }

    if (this.timeout < 1000) {
      errors.push('Timeout must be at least 1000ms');
    }

    if (this.parallelWorkers < 1) {
      errors.push('Parallel workers must be at least 1');
    }

    if (!['chromium', 'firefox', 'webkit'].includes(this.browser)) {
      errors.push('Browser must be one of: chromium, firefox, webkit');
    }

    return errors;
  }

  /**
   * Check if running in CI environment
   * @returns {boolean} True if CI
   */
  isCI() {
    return this.ci || !!(process.env.GITHUB_ACTIONS || process.env.JENKINS_URL);
  }

  /**
   * Get configuration summary
   * @returns {Object} Configuration summary
   */
  getSummary() {
    return {
      environment: process.env.NODE_ENV || 'development',
      baseUrl: this.baseUrl,
      apiBaseUrl: this.apiBaseUrl,
      browser: this.browser,
      headless: this.headless,
      parallelWorkers: this.parallelWorkers,
      ci: this.isCI(),
      features: this.features
    };
  }
}

// Export singleton instance
const config = new Config();

module.exports = { config, Config };
