# Playwright + Cucumber Test Automation Framework

![CI/CD Pipeline](https://github.com/ziyanda8611/StructureITAssessment/workflows/CI/CD%20Pipeline%20-%20Test%20Automation/badge.svg)
![Nightly Tests](https://github.com/ziyanda8611/StructureITAssessment/workflows/Nightly%20Test%20Suite/badge.svg)

Modern test automation framework with Playwright and Cucumber featuring Page Object Model and Allure reporting.

## 🚀 Quick Start

1. **Install dependencies**

   ```bash
   npm install
   npm run install:browsers
   ```

2. **Run tests**

   ```bash
   # API Tests (Recommended)
   npm run test:api:echo      # Run only Echo API tests

   # UI Tests
   npm run test:ui:cars       # Run only Cars UI tests
   ```

## 🧪 Test Execution Commands

### 🚀 **Quick Test & Report Workflows** (Recommended)

```bash
# Complete workflows with automatic report generation
npm run test:all:report         # Run ALL tests + open Allure report
npm run test:api:all:report      # Run ALL API tests + open report
npm run test:ui:all:report       # Run ALL UI tests + open report
```

### ✅ **COMPLETELY ISOLATED** API Tests

```bash
# Individual API Test Suites (NO UI contamination)
npm run test:api:echo           # Echo API tests ONLY (4 scenarios)
npm run test:api:cars           # Cars API tests ONLY (4 scenarios)
npm run test:api:all            # ALL API tests: Echo + Cars (8 scenarios)
```

### ✅ **COMPLETELY ISOLATED** UI Tests

```bash
# Individual UI Test Suites (NO API contamination)
npm run test:ui:practice        # Web inputs form tests ONLY (8 scenarios)
npm run test:ui:cars            # Cars showroom page tests ONLY (2 scenarios)
npm run test:ui:all             # ALL UI tests: Practice + Cars (10 scenarios)
```

### 🔄 **Combined Test Execution**

```bash
# Run ALL tests (API first, then UI) - Perfect for CI/CD
npm run test:all                # ALL API tests + ALL UI tests (18 scenarios total)
```

### 📊 **Report Generation**

```bash
# Generate and view Allure reports
npm run allure:generate         # Generate static Allure report
npm run allure:open             # Generate report + open in browser
npm run allure:serve            # Serve live Allure report
npm run clean:allure            # Clean previous results
```

### 🎯 **Isolation Guarantee**

- ✅ **Zero Cross-Contamination**: API commands execute ONLY API code
- ✅ **Zero Duplication**: Each test runs exactly once per command
- ✅ **Complete Separation**: UI commands execute ONLY UI code with browser
- ✅ **CI/CD Ready**: Perfect isolation for parallel pipeline execution

## 🔧 Configuration

### Allure Reports

- `npm run allure:serve` - Generate and serve interactive Allure report
- `npm run allure:generate` - Generate static Allure report
- `npm run clean:allure` - Clean Allure results directory

## 📁 Structure

```
src/
├── api/stepDefinitions/     # API test steps
├── ui/pages/               # Page objects
└── utils/                  # Utilities

features/
├── api/carsApi.feature     # API test scenarios
└── ui/                     # UI test scenarios
```

## ⚙️ Configuration

Create `.env` file:

```bash
BASE_URL=https://practice.expandtesting.com
HEADLESS=true
BROWSER=chromium
```

---

**Built with Playwright + Cucumber + Allure**

- `BROWSER`: Browser to use (chromium, firefox, webkit)
- `HEADLESS`: Run tests in headless mode (true/false)
- `LOG_LEVEL`: Logging level (debug, info, warn, error)

## 🧪 Running Tests

### 🌐 UI Tests

#### Practice Form Tests (Recommended)

```bash
# Run practice tests with visual documentation
npm run test:practice:allure:headed     # Headed mode with Allure screenshots
npm run test:practice:allure           # Headless mode with Allure screenshots
npm run test:practice:headed           # Headed mode only
npm run test:practice                  # Headless mode only
```

#### Cars Page Tests

```bash
# Run cars page tests
npm run test:cars:headed               # Headed mode (visible browser)
npm run test:cars                      # Headless mode
```

#### All UI Tests

```bash
npm run test:ui                        # All UI tests (headless)
npm run test:ui:debug                  # All UI tests (headed with debug)
```

### 🚀 API Tests

#### Cars API Tests (Clean & Focused)

```bash
# Recommended: Clean test run with report generation
npm run test:api:cars:allure && npm run allure:serve

# Individual commands:
npm run test:api:cars:allure           # Clean run with Allure integration
npm run test:api:cars                  # API tests only (headless)
```

#### All API Tests

```bash
npm run test:api                       # All API tests
```

### 📊 Report Generation

#### Allure Reports

```bash
# Generate and serve Allure report
npm run allure:generate               # Generate static report
npm run allure:serve                  # Serve interactive report
npm run clean:allure                  # Clean previous results

# Complete workflow (recommended):
npm run test:api:cars:allure && npm run allure:serve  # API tests with interactive report
```

### 🔄 Complete Test Suites

```bash
npm test                              # All tests (UI + API)
npm run test:allure                   # All tests with Allure (headless)
npm run test:allure:headed            # All tests with Allure (headed)
```

### Parallel Execution

```bash
npm run test:parallel
```

### Debug Mode

```bash
# Run with visible browser and debug logging
npm run test:debug
npm run test:ui:debug
npm run test:single:debug
```

### Specific Tags

```bash
# Run smoke tests
npx cucumber-js --tags @smoke

# Run regression tests
npx cucumber-js --tags @regression

# Exclude specific tags
npx cucumber-js --tags "not @skip"
```

### Different Browsers

```bash
# Chrome/Chromium (default)
BROWSER=chromium npm test

# Firefox
BROWSER=firefox npm test

# Safari/WebKit
BROWSER=webkit npm test
```

### Environment Configuration

```bash
# Headed mode
HEADLESS=false npm test

# Debug mode with slow motion
SLOW_MO=500 HEADLESS=false npm test

# Custom log level
LOG_LEVEL=debug npm test
```

## 🎯 Framework Features

### 📸 **Visual Test Documentation (NEW)**

- **Step-by-step Screenshots**: Automatic capture for every test action
- **Allure Integration**: Screenshots embedded in professional reports
- **Enhanced Debugging**: Visual trail for efficient issue identification
- **Professional Documentation**: Visual proof for stakeholders
- **Smart Capture**: Before/after screenshots for all interactions

### 🎨 **Comprehensive Screenshot Coverage**

- **Scenario Bookmarks**: Start/end screenshots for each test
- **Form Interactions**: Screenshot after every field fill
- **Button Actions**: Before/after screenshots for clicks
- **Verifications**: Visual confirmation of all assertions
- **Error States**: Screenshots for validation failures
- **Cleanup Actions**: Screenshots after form clearing

### 📊 **Advanced Reporting**

- **Allure Reports**: Professional HTML reports with visual documentation
- **Multiple Formats**: HTML, JSON, JUnit XML
- **Interactive Dashboard**: Drill-down capabilities
- **Trend Analysis**: Historical test execution trends
- **Screenshot Gallery**: Complete visual test trail
- **Failure Analysis**: Visual debugging information

### Page Object Model (POM)

- **BasePage.js**: Common methods for all pages with enhanced error handling
- **Specific Page Classes**: WebInputsPage, PracticeHomePage with robust selectors
- **Smart Interactions**: Auto-wait and retry mechanisms
- **Enhanced Locators**: Reliable element identification strategies

### 🔧 **Smart Test Infrastructure**

- **Single Browser Session**: Efficient resource usage across scenarios
- **Global Page Management**: Shared page instance for optimal performance
- **Auto-cleanup**: Form clearing between scenarios
- **Popup Handling**: Automatic popup/ad dismissal
- **Error Recovery**: Graceful handling of unexpected states

### Test Data Management

- **Faker.js Integration**: Dynamic realistic test data generation
- **Random Data**: Unique data for each test execution
- **Boundary Testing**: Maximum length and edge case validation
- **Environment-specific Data**: Different data sets per environment
- **Data Cleanup**: Automatic cleanup after tests

### API Testing

- **BaseApiClient.js**: Common HTTP methods with interceptors
- **Specific Clients**: UserApiClient for user operations
- **Data Models**: Structured response models with validation

### Configuration Management

- **Environment Variables**: Flexible configuration via .env
- **Multi-browser Support**: Chrome, Firefox, Safari/WebKit
- **Headed/Headless Modes**: Visual debugging or CI execution
- **Debug Features**: Slow motion, pause on failure
- **Feature Flags**: Enable/disable test suites

## 📝 Writing Tests

### Feature Files

Create feature files with comprehensive scenario coverage:

```gherkin
@ui @smoke @positive
Feature: Web Inputs Form Testing
  Test comprehensive web form functionality with visual validation

  @form @validation
  Scenario: Submit web inputs form with valid data
    Given I am on the Web inputs page
    When I fill the form with the following data:
      | field    | value        |
      | number   | 12345        |
      | text     | Test Input   |
      | password | TestPass123  |
      | date     | 2024-12-25   |
    And I click the Display Inputs button
    Then I should see the output form displayed
    And the output should match the input data
    When I clear the form outputs
    Then the form should be ready for next test

  @form @randomdata
  Scenario: Submit web inputs form with randomly generated data
    Given I am on the Web inputs page
    When I fill the form with random test data
    And I click the Display Inputs button
    Then I should see the output form displayed
    And the output should match the input data
```

### Enhanced Page Objects

### Step Definitions with Screenshots

## 🏷️ Tags

Available tags for organizing tests:

- `@ui` - UI tests
- `@api` - API tests
- `@smoke` - Smoke tests
- `@regression` - Regression tests
- `@positive` - Positive test cases
- `@negative` - Negative test cases
- `@skip` - Skip these tests
- `@cleanup` - Tests requiring data cleanup

## 📊 Reports & Visual Documentation

### 🎯 **Allure Reports** (Primary Reporting)

- **Interactive Dashboard**: `npm run allure:serve` → `http://localhost:4040`
- **Professional Presentation**: Complete test execution overview with visual documentation
- **Step-by-Step Screenshots**: Every test action with descriptive captions
- **Trend Analysis**: Historical test performance tracking
- **Failure Analysis**: Visual debugging with screenshot evidence
- **Test Categories**: Organized by features, tags, and severity

### 📁 **Report Locations**

- **Allure Results**: `allure-results/` (raw test data + screenshots)
- **Allure Report**: `allure-report/` (generated HTML dashboard)
- **Screenshots**: `allure-results/screenshots/` (step-by-step visual documentation)
- **Cucumber Reports**: `reports/cucumber-report.html` (backup reporting)

### 🎨 **Screenshot Documentation**

- **71+ Screenshots per Run**: Comprehensive visual coverage
- **Descriptive Naming**: Timestamp-based with action descriptions
- **Professional Captions**: Context-aware screenshot descriptions
- **Multiple Formats**: PNG format with full-page capture
- **Automatic Cleanup**: Old screenshots removed on new runs

### 📈 **Report Features**

- **Test Metrics**: Pass/fail rates, duration, trends
- **Visual Evidence**: Screenshot gallery for each test step
- **Error Analysis**: Visual debugging for failed tests
- **Environment Info**: Browser, OS, test configuration
- **Test Categories**: Organized by @tags and test types

## 🛠️ Utilities

### 📸 **Screenshot Helper** (NEW)

```javascript
import { ScreenshotHelper } from '../utils/screenshotHelper.js';

// Capture full page screenshot with automatic naming
const screenshot = await ScreenshotHelper.captureScreenshot(page, 'test-action', 'step');

// Capture element-specific screenshot
const elementScreenshot = await ScreenshotHelper.captureElementScreenshot(
  page,
  '#selector',
  'element-name'
);

// Get relative path for reporting
const relativePath = ScreenshotHelper.getRelativeScreenshotPath(absolutePath);
```

### 🎯 **Allure Helper** (NEW)

```javascript
import { AllureHelper } from '../utils/allureHelper.js';

// Attach screenshot to Allure report with description
AllureHelper.attachScreenshot(screenshotPath, 'Action completed successfully', this);

// Add test metadata
AllureHelper.addSeverity('critical');
AllureHelper.addTag('form-validation');
AllureHelper.addEnvironment('Browser', 'chromium');
```

### 📊 **Test Data Generator** (Enhanced)

```javascript
import { TestDataGenerator } from '../utils/testDataGenerator.js';

// Generate realistic web form data
const formData = TestDataGenerator.generateWebInputFormData();
// Returns: { number: '123456', text: 'realistic text', password: 'SecurePass123', date: '2024-01-15' }

// Generate user data with Faker.js
const user = TestDataGenerator.generateUser();
const company = TestDataGenerator.generateCompany();

// Generate boundary test data
const maxLengthData = TestDataGenerator.generateMaxLengthData();
```

### 🔍 **Logger** (Enhanced)

```javascript
import { logger } from '../utils/logger.js';

logger.info('Test step completed successfully');
logger.error('Test failed with validation error', {
  field: 'email',
  expectedValue: 'test@example.com',
  actualValue: 'invalid-email',
  screenshot: screenshotPath
});
logger.debug('Form validation details', { formData, validationResults });
```

### ⚙️ **Common Utils**

```javascript
import { CommonUtils } from '../utils/commonUtils.js';

await CommonUtils.wait(2000);
await CommonUtils.retry(operation, 3, 1000);
const randomValue = CommonUtils.generateRandomString(10);
```

## 🔧 Development

### Adding New Tests with Visual Documentation

1. **Create Feature File**

   ```gherkin
   @ui @regression
   Feature: New Feature Testing
     Scenario: Test scenario with visual validation
       Given I am on the target page
       When I perform test actions
       Then I should see expected results
   ```

2. **Implement Page Objects**

   ```javascript
   export class NewPage extends BasePage {
     async performAction() {
       await this.clickElement(this.selectors.actionButton);
       // Auto-screenshot capture handled by BasePage
     }
   }
   ```

3. **Write Step Definitions with Screenshots**

   ```javascript
   When('I perform test actions', async function () {
     await this.newPage.performAction();

     // Capture step screenshot
     const screenshot = await ScreenshotHelper.captureScreenshot(
       this.page,
       'action-completed',
       'step'
     );
     if (screenshot) {
       AllureHelper.attachScreenshot(screenshot, 'Action completed successfully', this);
     }
   });
   ```

4. **Add Test Data if Required**

   ```javascript
   // Add to testDataGenerator.js
   static generateNewFeatureData() {
     return {
       field1: faker.lorem.words(3),
       field2: faker.number.int({ min: 1, max: 1000 })
     };
   }
   ```

5. **Run Tests with Visual Validation**
   ```bash
   npm run test:practice:allure:headed  # Visual execution with screenshots
   npm run allure:serve                 # View comprehensive report
   ```

### 🎯 **Best Practices for Visual Testing**

- **Screenshot Strategy**: Capture screenshots after each meaningful action
- **Descriptive Captions**: Use clear, actionable screenshot descriptions
- **Step Granularity**: Balance between too few and too many screenshots
- **Error Documentation**: Always capture screenshots on failures
- **Test Data Variety**: Use both static and dynamic test data
- **Page Object Methods**: Keep step definitions simple, move logic to page objects
- **Allure Integration**: Always pass world context (`this`) to AllureHelper
- **Clean Test Data**: Ensure each test starts with clean state

### 📋 **Testing Checklist**

- ✅ Feature file with appropriate tags (@ui, @smoke, @regression)
- ✅ Page object methods for all UI interactions
- ✅ Step definitions with screenshot integration
- ✅ Test data generation for dynamic scenarios
- ✅ Verification steps with visual confirmation
- ✅ Cleanup steps for test isolation
- ✅ Descriptive scenario and step names
- ✅ Allure report validation after test run

### Code Style & Standards

- Use ESLint for code formatting with Playwright/Cucumber rules
- Follow JavaScript ES6+ standards with async/await
- Use descriptive variable and method names
- Implement proper error handling with visual documentation
- Write comprehensive JSDoc comments for utilities
- Maintain consistent screenshot naming conventions

## 🚦 CI/CD Integration

The framework is designed for CI/CD integration with comprehensive reporting:

```yaml
# GitHub Actions Example
name: Test Automation with Visual Reports

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: |
          npm ci
          npm run install:browsers

      - name: Run tests with Allure reporting
        run: npm run test:practice:allure
        env:
          HEADLESS: true
          CI: true
          LOG_LEVEL: info

      - name: Generate Allure Report
        run: npm run allure:generate
        if: always()

      - name: Upload Allure Results
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: allure-results
          path: allure-results/

      - name: Upload Screenshots
        uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-screenshots
          path: allure-results/screenshots/
```

### 📊 **CI/CD Features**

- **Headless Execution**: Optimized for CI environments
- **Comprehensive Reporting**: Allure reports with visual documentation
- **Artifact Collection**: Screenshots and test results preservation
- **Multi-browser Support**: Configurable browser selection
- **Parallel Execution**: Scalable test execution
- **Failure Analysis**: Visual debugging in CI environments

## 🐛 Troubleshooting

### Common Issues & Solutions

1. **Browser not found**

   ```bash
   npm run install:browsers
   # Or install specific browser: npx playwright install chromium
   ```

2. **Port in use**

   ```bash
   # Allure server port conflict
   npx allure serve allure-results --port 4041
   ```

3. **Timeout errors**

   ```bash
   # Increase timeout in cucumber.js or use debug mode
   SLOW_MO=500 HEADLESS=false npm run test:practice:headed
   ```

4. **Permission errors**

   ```bash
   # Windows: Run as administrator or check antivirus settings
   # macOS/Linux: Check file permissions
   chmod +x node_modules/.bin/*
   ```

5. **Screenshots not appearing in Allure**

   ```bash
   # Ensure allure-results directory exists
   npm run clean:allure
   npm run test:practice:allure:headed
   npm run allure:serve
   ```

6. **Memory issues with large screenshot collections**
   ```bash
   # Clean old screenshots and results
   npm run clean:allure
   # Or manually: Remove-Item allure-results -Recurse -Force
   ```

### 🔍 **Debug Mode**

**Visual Debugging:**

```bash
# Slow motion with visible browser
SLOW_MO=1000 HEADLESS=false npm run test:practice:headed

# Debug specific scenario
npm run test:single:debug  # Runs line 40 scenario only

# Full debug with logging
LOG_LEVEL=debug HEADLESS=false npm run test:debug
```

**Allure Debug:**

```bash
# Check Allure installation
npx allure --version

# Manual report generation
npx allure generate allure-results --clean --output allure-report
npx allure open allure-report
```

**Screenshot Debug:**

```bash
# Verify screenshot capture
ls allure-results/screenshots/  # Check if screenshots exist
# Windows: Get-ChildItem allure-results\screenshots\

# Check screenshot count
ls allure-results/screenshots/ | wc -l
# Windows: (Get-ChildItem allure-results\screenshots\).Count
```

### 📊 **Performance Optimization**

- **Single Browser Session**: Reuses browser instance across scenarios
- **Efficient Screenshots**: Only captures on meaningful actions
- **Smart Cleanup**: Removes old screenshots before new runs
- **Optimized Selectors**: Uses reliable, fast element identification
- **Parallel Execution**: `npm run test:parallel` for faster execution

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

## � Additional Resources

- **[Playwright Documentation](https://playwright.dev/)** - Browser automation framework
- **[Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)** - BDD testing framework
- **[Allure Framework](https://docs.qameta.io/allure/)** - Test reporting framework
- **[Page Object Model Pattern](https://playwright.dev/docs/pom)** - Design pattern guide
- **[Faker.js Documentation](https://fakerjs.dev/)** - Test data generation
- **[Best Practices Guide](https://playwright.dev/docs/best-practices)** - Playwright recommendations

### 🎯 **Framework Highlights**

This framework provides **enterprise-grade test automation** with:

✅ **100% Visual Documentation** - Every test step captured and documented  
✅ **Professional Reporting** - Allure reports with interactive dashboards  
✅ **Robust Architecture** - Page Object Model with smart error handling  
✅ **Dynamic Test Data** - Faker.js integration for realistic scenarios  
✅ **CI/CD Ready** - Optimized for continuous integration pipelines  
✅ **Multi-browser Support** - Chrome, Firefox, Safari testing  
✅ **Debug-friendly** - Visual debugging with headed mode support  
✅ **Scalable Design** - Parallel execution and efficient resource usage

### 🚀 **Quick Start Summary**

```bash
# 1. Install and setup
npm install && npm run install:browsers

# 2. Run tests with visual documentation
npm run test:practice:allure:headed

# 3. View comprehensive report
npm run allure:serve
# Open: http://localhost:4040

# 4. Explore features
# - Step-by-step screenshots
# - Interactive test dashboard
# - Visual failure analysis
# - Professional documentation
```

## 🔄 CI/CD Pipeline

This project includes comprehensive GitHub Actions workflows for continuous integration and deployment:

### Main CI Pipeline (`.github/workflows/ci.yml`)

Runs on every push and pull request to `main` and `develop` branches:

- **API Tests**: Validates all API endpoints (Echo & Cars)
- **UI Tests**: Cross-browser testing with Playwright
- **Integration Tests**: End-to-end validation
- **Code Quality**: ESLint and Prettier checks
- **Test Reports**: Automatic Allure report generation
- **Artifacts**: Test results preserved for 7-30 days

### Nightly Test Suite (`.github/workflows/nightly.yml`)

Comprehensive testing across multiple browsers:

- **Scheduled**: Runs daily at 2 AM UTC
- **Multi-browser**: Chromium, Firefox, WebKit
- **Performance**: Multiple test runs for consistency
- **Extended Artifacts**: Results kept for 30 days

### Release Pipeline (`.github/workflows/release.yml`)

Quality gate for releases:

- **Pre-release Validation**: Full test suite execution
- **Test Documentation**: Automated test summary generation
- **Long-term Storage**: Release artifacts kept for 1 year

### Pipeline Features

- ✅ **Parallel Execution**: API and UI tests run simultaneously
- ✅ **Multi-browser Support**: Chromium, Firefox, WebKit
- ✅ **Artifact Management**: Test reports and screenshots preserved
- ✅ **Failure Analysis**: Detailed logs and screenshots on failures
- ✅ **Performance Monitoring**: Nightly performance validation
- ✅ **Quality Gates**: Code linting and formatting checks
- ✅ **Release Validation**: Comprehensive testing before releases

### Setting Up CI/CD

1. Push code to GitHub repository
2. Workflows automatically activate on push/PR
3. View results in the Actions tab
4. Download test reports from artifacts
5. Check status badges in README

### Environment Variables

The pipelines use these environment variables:

- `NODE_OPTIONS=''` - Disables debugging for clean execution
- `HEADLESS='true'` - Runs browsers in headless mode
- `CI=true` - Enables CI-specific configurations

---

**Built with ❤️ for comprehensive test automation and visual documentation**
