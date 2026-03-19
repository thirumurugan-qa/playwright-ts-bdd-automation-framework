Feature: loginPage

  @smoke @checkout
  Scenario: User validate landing page after login as standard_user
    Given User is logged in with "StandardUser"
    Then user should be on products page
