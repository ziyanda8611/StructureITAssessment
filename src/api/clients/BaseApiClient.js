const axios = require('axios');
const https = require('https');
const { logger } = require('../../utils/logger.js');

/**
 * Base API client class that provides common functionality for all API clients
 */
class BaseApiClient {
  constructor(baseURL = process.env.API_BASE_URL) {
    this.baseURL = baseURL;
    this.timeout = 30000;
    this.headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    };
    
    // Create axios instance with default config
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: this.timeout,
      headers: this.headers,
      httpsAgent: new https.Agent({
        rejectUnauthorized: false // Ignore self-signed certificate errors for testing
      })
    });

    // Request interceptor for logging
    this.client.interceptors.request.use(
      (config) => {
        logger.info(`API Request: ${config.method?.toUpperCase()} ${config.url}`, {
          data: config.data,
          params: config.params,
          headers: config.headers
        });
        return config;
      },
      (error) => {
        logger.error('API Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor for logging
    this.client.interceptors.response.use(
      (response) => {
        logger.info(`API Response: ${response.status} ${response.statusText}`, {
          data: response.data,
          headers: response.headers
        });
        return response;
      },
      (error) => {
        logger.error('API Response Error:', {
          status: error.response?.status,
          statusText: error.response?.statusText,
          data: error.response?.data,
          message: error.message
        });
        return Promise.reject(error);
      }
    );
  }

  /**
   * Set authorization header
   * @param {string} token - Authorization token
   * @param {string} type - Token type (Bearer, Basic, etc.)
   */
  setAuthToken(token, type = 'Bearer') {
    this.headers.Authorization = `${type} ${token}`;
    this.client.defaults.headers.common['Authorization'] = `${type} ${token}`;
    logger.info(`Authorization header set: ${type} ${token.substring(0, 10)}...`);
  }

  /**
   * Remove authorization header
   */
  removeAuthToken() {
    delete this.headers.Authorization;
    delete this.client.defaults.headers.common['Authorization'];
    logger.info('Authorization header removed');
  }

  /**
   * Set custom headers
   * @param {Object} headers - Headers object
   */
  setHeaders(headers) {
    this.headers = { ...this.headers, ...headers };
    this.client.defaults.headers = { ...this.client.defaults.headers, ...headers };
    logger.info('Custom headers set:', headers);
  }

  /**
   * Perform GET request
   * @param {string} endpoint - API endpoint
   * @param {Object} params - Query parameters
   * @param {Object} config - Axios config
   * @returns {Promise<Object>} Response data
   */
  async get(endpoint, params = {}, config = {}) {
    try {
      const response = await this.client.get(endpoint, {
        params,
        ...config
      });
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      };
    } catch (error) {
      this.handleError(error, 'GET', endpoint);
      throw error;
    }
  }

  /**
   * Perform POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @param {Object} config - Axios config
   * @returns {Promise<Object>} Response data
   */
  async post(endpoint, data = {}, config = {}) {
    try {
      const response = await this.client.post(endpoint, data, config);
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      };
    } catch (error) {
      this.handleError(error, 'POST', endpoint);
      throw error;
    }
  }

  /**
   * Perform PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @param {Object} config - Axios config
   * @returns {Promise<Object>} Response data
   */
  async put(endpoint, data = {}, config = {}) {
    try {
      const response = await this.client.put(endpoint, data, config);
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      };
    } catch (error) {
      this.handleError(error, 'PUT', endpoint);
      throw error;
    }
  }

  /**
   * Perform PATCH request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @param {Object} config - Axios config
   * @returns {Promise<Object>} Response data
   */
  async patch(endpoint, data = {}, config = {}) {
    try {
      const response = await this.client.patch(endpoint, data, config);
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      };
    } catch (error) {
      this.handleError(error, 'PATCH', endpoint);
      throw error;
    }
  }

  /**
   * Perform DELETE request
   * @param {string} endpoint - API endpoint
   * @param {Object} config - Axios config
   * @returns {Promise<Object>} Response data
   */
  async delete(endpoint, config = {}) {
    try {
      const response = await this.client.delete(endpoint, config);
      return {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data
      };
    } catch (error) {
      this.handleError(error, 'DELETE', endpoint);
      throw error;
    }
  }

  /**
   * Handle API errors
   * @param {Error} error - Error object
   * @param {string} method - HTTP method
   * @param {string} endpoint - API endpoint
   */
  handleError(error, method, endpoint) {
    const errorInfo = {
      method,
      endpoint,
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    };
    
    logger.error(`API ${method} ${endpoint} failed:`, errorInfo);
  }

  /**
   * Verify response status
   * @param {Object} response - Response object
   * @param {number} expectedStatus - Expected status code
   */
  verifyStatus(response, expectedStatus) {
    if (response.status !== expectedStatus) {
      throw new Error(`Expected status ${expectedStatus} but got ${response.status}`);
    }
    logger.info(`Status verification passed: ${response.status}`);
  }

  /**
   * Verify response contains expected data
   * @param {Object} response - Response object
   * @param {string} property - Property path to check
   * @param {*} expectedValue - Expected value
   */
  verifyResponseProperty(response, property, expectedValue) {
    const actualValue = this.getNestedProperty(response.data, property);
    if (actualValue !== expectedValue) {
      throw new Error(`Expected ${property} to be ${expectedValue} but got ${actualValue}`);
    }
    logger.info(`Response property verification passed: ${property} = ${expectedValue}`);
  }

  /**
   * Get nested property from object
   * @param {Object} obj - Object to search in
   * @param {string} path - Property path (dot notation)
   * @returns {*} Property value
   */
  getNestedProperty(obj, path) {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  }
}

module.exports = { BaseApiClient };