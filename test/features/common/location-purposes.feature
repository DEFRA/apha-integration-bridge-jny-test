@dev
Feature: Livestock unit purposes in location responses

  Scenario: 01 Location search returns the purpose for each livestock unit
    Given the user submits "{{locationsFind.endpoint}}" locations find POST request with ids "{{locationPurposes.ids}}"
    When the request is processed by the system
    Then the response should include livestock unit purposes for "{{locationPurposes.locations}}"

  Scenario: 02 Holding locations return the purpose for each livestock unit
    Given the user submits "{{holdingsRelated.endpoint}}" holding relationship GET request for CPH "{{locationPurposes.cph}}" and relationship "locations"
    When the request is processed by the system
    Then the response should include livestock unit purposes for "{{locationPurposes.locations}}"
