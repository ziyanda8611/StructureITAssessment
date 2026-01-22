const winston = require('winston');
const path = require('path');

/**
 * Logger configuration for the test framework
 */
class Logger {
  constructor() {
    this.logger = this.createLogger();
  }

  createLogger() {
    // Create logs directory if it doesn't exist
    const logDir = path.resolve(process.cwd(), 'reports', 'logs');
    
    // Define log format
    const logFormat = winston.format.combine(
      winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss'
      }),
      winston.format.errors({ stack: true }),
      winston.format.json(),
      winston.format.printf(({ timestamp, level, message, ...meta }) => {
        return `${timestamp} [${level.toUpperCase()}]: ${message} ${
          Object.keys(meta).length ? JSON.stringify(meta, null, 2) : ''
        }`;
      })
    );

    // Create logger instance
    return winston.createLogger({
      level: process.env.LOG_LEVEL || 'info',
      format: logFormat,
      defaultMeta: { service: 'test-automation' },
      transports: [
        // Write to console
        new winston.transports.Console({
          format: winston.format.combine(
            winston.format.colorize(),
            winston.format.simple()
          )
        }),
        
        // Write to file
        new winston.transports.File({
          filename: path.join(logDir, 'error.log'),
          level: 'error',
          maxsize: 5242880, // 5MB
          maxFiles: 5
        }),
        
        // Write all logs to combined file
        new winston.transports.File({
          filename: path.join(logDir, 'combined.log'),
          maxsize: 5242880, // 5MB
          maxFiles: 10
        }),
        
        // Write test-specific logs
        new winston.transports.File({
          filename: path.join(logDir, 'tests.log'),
          level: 'info',
          maxsize: 5242880, // 5MB
          maxFiles: 5
        })
      ],
      
      // Handle exceptions
      exceptionHandlers: [
        new winston.transports.File({
          filename: path.join(logDir, 'exceptions.log')
        })
      ],
      
      // Handle rejections
      rejectionHandlers: [
        new winston.transports.File({
          filename: path.join(logDir, 'rejections.log')
        })
      ]
    });
  }

  /**
   * Log info message
   * @param {string} message - Log message
   * @param {Object} meta - Additional metadata
   */
  info(message, meta = {}) {
    this.logger.info(message, meta);
  }

  /**
   * Log debug message
   * @param {string} message - Log message
   * @param {Object} meta - Additional metadata
   */
  debug(message, meta = {}) {
    this.logger.debug(message, meta);
  }

  /**
   * Log warning message
   * @param {string} message - Log message
   * @param {Object} meta - Additional metadata
   */
  warn(message, meta = {}) {
    this.logger.warn(message, meta);
  }

  /**
   * Log error message
   * @param {string} message - Log message
   * @param {Object} meta - Additional metadata
   */
  error(message, meta = {}) {
    this.logger.error(message, meta);
  }

  /**
   * Log step execution
   * @param {string} stepName - Step name
   * @param {string} status - Step status (started, passed, failed)
   * @param {Object} meta - Additional metadata
   */
  logStep(stepName, status, meta = {}) {
    const stepInfo = {
      step: stepName,
      status: status,
      timestamp: new Date().toISOString(),
      ...meta
    };
    
    switch (status) {
      case 'started':
        this.info(`Step started: ${stepName}`, stepInfo);
        break;
      case 'passed':
        this.info(`Step passed: ${stepName}`, stepInfo);
        break;
      case 'failed':
        this.error(`Step failed: ${stepName}`, stepInfo);
        break;
      default:
        this.info(`Step ${status}: ${stepName}`, stepInfo);
    }
  }

  /**
   * Log test scenario
   * @param {string} scenarioName - Scenario name
   * @param {string} status - Scenario status
   * @param {Object} meta - Additional metadata
   */
  logScenario(scenarioName, status, meta = {}) {
    const scenarioInfo = {
      scenario: scenarioName,
      status: status,
      timestamp: new Date().toISOString(),
      ...meta
    };
    
    switch (status) {
      case 'started':
        this.info(`Scenario started: ${scenarioName}`, scenarioInfo);
        break;
      case 'passed':
        this.info(`Scenario passed: ${scenarioName}`, scenarioInfo);
        break;
      case 'failed':
        this.error(`Scenario failed: ${scenarioName}`, scenarioInfo);
        break;
      default:
        this.info(`Scenario ${status}: ${scenarioName}`, scenarioInfo);
    }
  }

  /**
   * Log API request/response
   * @param {string} method - HTTP method
   * @param {string} url - Request URL
   * @param {Object} requestData - Request data
   * @param {Object} responseData - Response data
   */
  logApiCall(method, url, requestData = {}, responseData = {}) {
    const apiInfo = {
      method: method,
      url: url,
      request: requestData,
      response: {
        status: responseData.status,
        statusText: responseData.statusText,
        headers: responseData.headers,
        data: responseData.data
      },
      timestamp: new Date().toISOString()
    };
    
    this.info(`API Call: ${method} ${url}`, apiInfo);
  }

  /**
   * Log performance metrics
   * @param {string} operation - Operation name
   * @param {number} duration - Duration in milliseconds
   * @param {Object} meta - Additional metadata
   */
  logPerformance(operation, duration, meta = {}) {
    const perfInfo = {
      operation: operation,
      duration: duration,
      unit: 'ms',
      timestamp: new Date().toISOString(),
      ...meta
    };
    
    this.info(`Performance: ${operation} took ${duration}ms`, perfInfo);
  }

  /**
   * Create child logger with additional context
   * @param {Object} context - Additional context
   * @returns {Object} Child logger
   */
  child(context) {
    return this.logger.child(context);
  }
}

// Create and export logger instance
const logger = new Logger();
module.exports = { logger };