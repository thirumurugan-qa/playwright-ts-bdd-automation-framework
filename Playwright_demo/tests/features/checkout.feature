Feature: Checkout Flow

  @smoke @checkout
  Scenario: User completes end-to-end checkout successfully
    Given User is logged in with "StandardUser"
    When User adds "Sauce Labs Backpack" to the cart
    And User navigates to cart
    Then User should see "Sauce Labs Backpack" in cart
    When User proceeds to checkout
    And User enters checkout details "Thiru" "N" "600001"
    And User continues checkout
    Then User should see checkout overview
    When User finishes the order
    Then User should see success message "Thank you for your order!"
