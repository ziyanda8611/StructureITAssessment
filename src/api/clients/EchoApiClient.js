const { BaseApiClient } = require('./BaseApiClient.js');
const { logger } = require('../../utils/logger.js');

/**
 * Echo API client for handling echo-related API operations
 */
class EchoApiClient extends BaseApiClient {
  constructor(baseURL = process.env.BASE_URL || 'https://practice.expandtesting.com') {
    super(baseURL);
    this.endpoints = {
      echo: '/api/echo'  // Original echo endpoint that returns "Hi [name]"
    };
  }

  /**
   * Echo API - sends a message and receives it back
   * @param {Object} data - Message data to echo
   * @returns {Promise<Object>} API response with echoed data
   */
  async echo(data) {
    try {
      // Transform data to use 'name' field as expected by the practice.expandtesting.com API
      const requestData = {
        name: data.message || data.name || data
      };
      
      logger.info('Sending echo request:', requestData);
      const response = await this.client.post(this.endpoints.echo, requestData);
      
      return {
        status: response.status,
        data: response.data,  // Original API returns {"message": "Hi [name]"}
        headers: response.headers
      };
    } catch (error) {
      logger.error('Error sending echo request:', error.message);
      return {
        status: error.response?.status || 500,
        error: error.response?.data || { message: error.message },
        headers: error.response?.headers || {}
      };
    }
  }
}

module.exports = { EchoApiClient };