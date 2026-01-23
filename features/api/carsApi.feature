@api @api-cars
Feature: Cars API Testing
  As a developer
  I want to test the cars API endpoints
  So that I can verify the API functionality and data integrity

  Background:
    Given the API client is initialized

  @smoke @get
  Scenario: Get all cars from API
    When I send a GET request to "/api/cars"
    Then the response status should be 200
    And the response should contain cars data
    And the cars data should be valid
    And each car should have required fields

  @functional @get
  Scenario: Verify cars API response structure
    When I send a GET request to "/api/cars"
    Then the response status should be 200
    And the response should be in JSON format
    And the response should contain an array of cars
    And each car should have "id" field
    And each car should have "brand" field
    And each car should have "model" field
    And each car should have "year" field
    And each car should have "type" field


  @performance @get
  Scenario: Verify API response time
    When I send a GET request to "/api/cars"
    Then the response status should be 200
    And the response time should be less than 5000ms
    And the response should contain cars data


  @comprehensive @get
  Scenario: Complete cars API workflow
    Given the API client is initialized
    When I send a GET request to "/api/cars"
    Then the response status should be 200
    And the response should contain cars data
    And the cars data should be valid
    And each car should have required fields