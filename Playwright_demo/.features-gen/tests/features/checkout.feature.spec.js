// Generated from: tests\features\checkout.feature
import { test } from "../../../tests/fixtures/fixture.ts";

test.describe('Checkout Flow', () => {

  test('User completes end-to-end checkout successfully', { tag: ['@smoke', '@checkout'] }, async ({ Given, When, Then, And, pageFactory }) => { 
    await Given('User is logged in with "StandardUser"', null, { pageFactory }); 
    await When('User adds "Sauce Labs Backpack" to the cart', null, { pageFactory }); 
    await And('User navigates to cart', null, { pageFactory }); 
    await Then('User should see "Sauce Labs Backpack" in cart', null, { pageFactory }); 
    await When('User proceeds to checkout', null, { pageFactory }); 
    await And('User enters checkout details "Thiru" "N" "600001"', null, { pageFactory }); 
    await And('User continues checkout', null, { pageFactory }); 
    await Then('User should see checkout overview', null, { pageFactory }); 
    await When('User finishes the order', null, { pageFactory }); 
    await Then('User should see success message "Thank you for your order!"', null, { pageFactory }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\checkout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@smoke","@checkout"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given User is logged in with \"StandardUser\"","stepMatchArguments":[{"group":{"start":23,"value":"\"StandardUser\"","children":[{"start":24,"value":"StandardUser","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When User adds \"Sauce Labs Backpack\" to the cart","stepMatchArguments":[{"group":{"start":10,"value":"\"Sauce Labs Backpack\"","children":[{"start":11,"value":"Sauce Labs Backpack","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And User navigates to cart","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then User should see \"Sauce Labs Backpack\" in cart","stepMatchArguments":[{"group":{"start":16,"value":"\"Sauce Labs Backpack\"","children":[{"start":17,"value":"Sauce Labs Backpack","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When User proceeds to checkout","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And User enters checkout details \"Thiru\" \"N\" \"600001\"","stepMatchArguments":[{"group":{"start":29,"value":"\"Thiru\"","children":[{"start":30,"value":"Thiru","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":37,"value":"\"N\"","children":[{"start":38,"value":"N","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":41,"value":"\"600001\"","children":[{"start":42,"value":"600001","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And User continues checkout","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then User should see checkout overview","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"When User finishes the order","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"Then User should see success message \"Thank you for your order!\"","stepMatchArguments":[{"group":{"start":32,"value":"\"Thank you for your order!\"","children":[{"start":33,"value":"Thank you for your order!","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end