module.exports = {
  default: {
    paths: ['features/ui/**/*.feature'],
    require: ['hooks/**/*.js', 'src/ui/**/*.js', 'src/utils/**/*.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    timeout: 30000, // Set global timeout to 30 seconds
    reporterOptions: {
      'allure-cucumberjs/reporter': {
        outputDir: './allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false
      }
    }
  },
  ui: {
    paths: ['features/ui/**/*.feature'],
    require: ['hooks/**/*.js', 'src/ui/**/*.js', 'src/utils/**/*.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    timeout: 60000, // Set UI timeout to 60 seconds
    reporterOptions: {
      'allure-cucumberjs/reporter': {
        outputDir: './allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false
      }
    }
  },
  api: {
    paths: ['features/api/**/*.feature'],
    require: ['src/api/stepDefinitions/*.js', 'src/api/clients/**/*.js', 'src/utils/logger.js'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    timeout: 30000,
    reporterOptions: {
      'allure-cucumberjs/reporter': {
        outputDir: './allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true
      }
    }
  },
  'api-safe': {
    paths: ['features/api/**/*.feature'],
    require: ['src/api/stepDefinitions/*.js', 'src/api/clients/**/*.js', 'src/utils/logger.js'],
    format: ['progress', 'json:allure-results/results.json'],
    timeout: 30000
  },
  cars: {
    paths: ['features/api/carsApi.feature'],
    require: [
      'src/api/stepDefinitions/carsApiSteps.js',
      'src/api/clients/CarsApiClient.js',
      'src/api/clients/BaseApiClient.js',
      'src/utils/logger.js'
    ],
    format: ['progress', 'allure-cucumberjs/reporter'],
    timeout: 30000,
    reporterOptions: {
      'allure-cucumberjs/reporter': {
        outputDir: './allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true
      }
    }
  },
  echo: {
    paths: ['features/api/echoApi.feature'],
    require: [
      'src/api/stepDefinitions/echoApiSteps.js',
      'src/api/clients/EchoApiClient.js',
      'src/api/clients/BaseApiClient.js',
      'src/utils/logger.js'
    ],
    format: ['progress', 'allure-cucumberjs/reporter'],
    timeout: 30000,
    reporterOptions: {
      'allure-cucumberjs/reporter': {
        outputDir: './allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: true
      }
    }
  }
};
