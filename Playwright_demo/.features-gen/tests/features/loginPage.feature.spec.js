// Generated from: tests\features\loginPage.feature
import { test } from "../../../tests/fixtures/fixture.ts";

test.describe('loginPage', () => {

  test('User validate landing page after login as standard_user', { tag: ['@smoke', '@checkout'] }, async ({ Given, Then, pageFactory }) => { 
    await Given('User is logged in with "StandardUser"', null, { pageFactory }); 
    await Then('user should be on products page', null, { pageFactory }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\features\\loginPage.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":4,"tags":["@smoke","@checkout"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given User is logged in with \"StandardUser\"","stepMatchArguments":[{"group":{"start":23,"value":"\"StandardUser\"","children":[{"start":24,"value":"StandardUser","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then user should be on products page","stepMatchArguments":[]}]},
]; // bdd-data-end