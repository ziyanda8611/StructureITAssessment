@ui @ui-cars
Feature: Cars Showroom Page Testing
  As a user
  I want to navigate to the cars page
  So that I can browse and interact with car listings

  Background:
    Given the browser is initialized

  @navigation @smoke
  Scenario: Navigate to cars endpoint and verify page loads
    When I navigate to "/cars" endpoint
    And I wait for the cars page to load
    Then the page should load successfully

  @interaction
  Scenario: Navigate to cars endpoint and click VW Golf hyperlink
    When I navigate to "/cars" endpoint
    And I wait for the cars page to load
    And I click on "VW Golf" hyperlink
    Then the page should load successfully
