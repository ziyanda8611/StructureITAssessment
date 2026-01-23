const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { EchoApiClient } = require('../clients/EchoApiClient.js');
const { logger } = require('../../utils/logger.js');

/**
 * Echo API Step Definitions for echo-related API operations
 */
class EchoApiSteps {
  constructor() {
    this.echoApiClient = null;
    this.response = null;
    this.responseData = null;
    this.responseTime = null;
    this.requestStartTime = null;
    this.requestBody = null;
    this.originalMessage = null;
  }

  initialize() {
    const baseURL = process.env.BASE_URL || 'https://practice.expandtesting.com';
    this.echoApiClient = new EchoApiClient(baseURL);
    logger.info(`Echo API client initialized with base URL: ${baseURL}`);
  }

  cleanup() {
    this.response = null;
    this.responseData = null;
    this.responseTime = null;
    this.requestStartTime = null;
    this.requestBody = null;
    this.originalMessage = null;
  }

  measureResponseTime(startTime) {
    this.responseTime = Date.now() - startTime;
    logger.info(`API response time: ${this.responseTime}ms`);
  }
}

const echoApiSteps = new EchoApiSteps();

// Hooks
Before('@echo', async function () {
  echoApiSteps.initialize();
});

After('@echo', async function () {
  echoApiSteps.cleanup();
});

// Given steps
Given('the Echo API client is initialized', function () {
  echoApiSteps.initialize();
  expect(echoApiSteps.echoApiClient).toBeDefined();
  logger.info('Echo API client initialization verified');

  // Attach initialization details to Allure
  const initDetails = {
    baseURL: process.env.BASE_URL || 'https://practice.expandtesting.com',
    clientType: 'EchoApiClient',
    environment: process.env.NODE_ENV || 'test',
    timestamp: new Date().toISOString()
  };

  try {
    if (typeof this.attach === 'function') {
      this.attach(JSON.stringify(initDetails, null, 2), 'application/json');
    }
  } catch (e) {
    console.log('Echo API Client Initialized:', JSON.stringify(initDetails, null, 2));
  }
});

// When steps
When('I send a POST request to {string} with message {string}', async function (endpoint, message) {
  echoApiSteps.requestStartTime = Date.now();

  // Store the original message for validation
  echoApiSteps.originalMessage = message;
  
  // Construct the JSON body internally
  echoApiSteps.requestBody = { message: message };
  logger.info(`Constructed request body: ${message}`);

  if (endpoint === '/api/echo') {
    echoApiSteps.response = await echoApiSteps.echoApiClient.echo(echoApiSteps.requestBody);
  } else {
    throw new Error(
      `Endpoint ${endpoint} is not supported. Only '/api/echo' endpoint is available.`
    );
  }

  echoApiSteps.measureResponseTime(echoApiSteps.requestStartTime);
  echoApiSteps.responseData = echoApiSteps.response.data;

  logger.info(`API request sent to: ${endpoint}, Status: ${echoApiSteps.response.status}`);

  // Attach response details to Allure
  const responseDetails = {
    endpoint: endpoint,
    method: 'POST',
    status: echoApiSteps.response.status,
    responseTime: echoApiSteps.responseTime + 'ms',
    timestamp: new Date().toISOString(),
    requestBody: echoApiSteps.requestBody,
    responseData: echoApiSteps.responseData
  };

  try {
    if (typeof this.attach === 'function') {
      this.attach(JSON.stringify(responseDetails, null, 2), 'application/json');
    }
  } catch (e) {
    console.log('API Response:', JSON.stringify(responseDetails, null, 2));
  }
});

// Then steps
Then('the echo response status should be {int}', function (expectedStatus) {
  expect(echoApiSteps.response).toBeDefined();
  expect(echoApiSteps.response.status).toBe(expectedStatus);
  logger.info(`Echo API response status verified: ${expectedStatus}`);
});

Then('the response should echo back the message', function () {
  expect(echoApiSteps.responseData).toBeDefined();
  expect(echoApiSteps.originalMessage).toBeDefined();

  // Verify that the response contains a message field
  expect(echoApiSteps.responseData).toHaveProperty('message');
  expect(echoApiSteps.responseData.message).toBeDefined();

  // The API prefixes the input with "Hi " - verify that the response contains the original message
  const originalMessage = echoApiSteps.originalMessage;
  const expectedResponse = `Hi ${originalMessage}`;
  expect(echoApiSteps.responseData.message).toBe(expectedResponse);

  logger.info(
    `Response correctly echoed back with greeting: "${echoApiSteps.responseData.message}"`
  );
});

Then('the response should contain {string}', function (expectedText) {
  expect(echoApiSteps.responseData).toBeDefined();

  // The API returns "Hi [name]" format, so check if the response contains the expected text
  if (echoApiSteps.responseData.message) {
    const expectedResponse = `Hi ${expectedText}`;
    expect(echoApiSteps.responseData.message).toBe(expectedResponse);
    logger.info(`Response correctly contains expected format: "${expectedResponse}"`);
  } else {
    // Fallback: check if the expected text is anywhere in the response
    const responseString = JSON.stringify(echoApiSteps.responseData);
    expect(responseString).toContain(expectedText);
    logger.info(`Response contains expected text: ${expectedText}`);
  }
});
