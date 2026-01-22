@ui @smoke @practice
Feature: Web Inputs Form Testing
  As a user of the practice website
  I want to test the web inputs functionality
  So that I can verify form input and output behavior

  Background:
    Given I am on the Web inputs form page

  @positive @form-submission
  Scenario: Submit web inputs form with valid data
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

  @positive @form-submission @random-data
  Scenario: Submit web inputs form with randomly generated data
    When I fill the form with random test data
    And I click the Display Inputs button
    Then I should see the output form displayed
    And the output should match the input data
    When I clear the form outputs

  @positive @individual-fields
  Scenario Outline: Test individual form fields
    When I enter "<value>" in the "<field>" field
    And I click the Display Inputs button
    Then the "<field>" output should display "<value>"
    When I clear the form outputs

    Examples:
      | field    | value           |
      | number   | 999             |
      | text     | Sample Text     |
      | password | SecurePass456   |
      | date     | 2023-06-15      |

  @validation @number-field
  Scenario: Validate number field only accepts numbers
    When I enter "abc123" in the "number" field
    Then the number field should only contain "123"
    When I clear the form outputs

  @validation @date-field
  Scenario: Validate date field with date picker
    When I click on the date field
    Then I should see a date picker
    When I select a date from the date picker
    And I click the Display Inputs button
    Then the selected date should be displayed in the output
    When I clear the form outputs

  @edge-cases
  Scenario: Test form with empty fields
    When I leave all fields empty
    And I click the Display Inputs button
    Then the output should show empty values for all fields
    When I clear the form outputs

#   @edge-cases
#   Scenario: Test form with maximum length inputs
#     When I fill the form with maximum length data:
#       | field    | value                                                    |
#       | number   | 999999                                                   |
#       | text     | This is a very long text input to test maximum length   |
#       | password | ComplexPassword123!@#$%^&*()                            |
#       | date     | 2025-12-31                                               |
#     And I click the Display Inputs button
#     Then I should see the output form displayed
#     And the output should match the input data
#     When I clear the form outputs

 