module.exports = {
  default: {
    // Feature files location
    features: ['./features/**/*.feature'],
    
    // Step definitions location
    require: [
      './hooks/**/*.js',
      './src/**/*.js'
    ],
    
    // Formatters for reporting
    format: [
      '@cucumber/pretty-formatter',
      'json:reports/cucumber-report.json',
      'html:reports/cucumber-report.html'
    ],
    
    // Tags to run/exclude
    tags: 'not @skip',
    
    // Parallel execution
    parallel: 1,
    
    // Retry failed scenarios
    retry: 1,
    
    // Timeout for steps (milliseconds)
    timeout: 60000,
    
    // Exit on first failure
    failFast: false,
    
    // Strict mode - fail if there are undefined steps
    strict: true,
    
    // Dry run - check if all steps are defined
    dryRun: false,
    
    // World parameters
    worldParameters: {
      browser: 'chromium',
      headless: true,
      slowMo: 0,
      timeout: 30000
    },
    
    // Profile configurations
    profiles: {
      ui: {
        features: ['./features/ui/**/*.feature'],
        require: ['./hooks/**/*.js', './src/ui/**/*.js'],
        tags: '@ui and not @skip'
      },
      api: {
        features: ['./features/api/**/*.feature'],
        require: ['./hooks/**/*.js', './src/api/**/*.js'],
        tags: '@api and not @skip'
      },
      smoke: {
        tags: '@smoke and not @skip'
      },
      regression: {
        tags: '@regression and not @skip'
      },
      headless: {
        worldParameters: {
          headless: true
        }
      },
      headed: {
        worldParameters: {
          headless: false,
          slowMo: 500
        }
      }
    }
  }
};