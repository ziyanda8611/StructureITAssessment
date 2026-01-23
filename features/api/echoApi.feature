@api @echo
Feature: Echo API Testing
  As a developer
  I want to test the echo API endpoint
  So that I can verify POST request functionality and response echoing

  Background:
    Given the Echo API client is initialized

  @smoke @post
  Scenario Outline: Test echo API with different messages
    When I send a POST request to "/api/echo" with message "<message>"
    Then the echo response status should be 200
    And the response should echo back the message
    And the response should contain "<message>"

    Examples:
      | message                      |
      | Hansie                       |
      | Testing echo functionality   |
      | Hello World!                 |
      | API automation test          |