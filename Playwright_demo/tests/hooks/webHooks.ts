import{test,createBdd} from "playwright-bdd";
import fs from "fs-extra";
import path from "path";

const{BeforeWorker,AfterWorker,AfterScenario,AfterStep,AfterAll} = createBdd(test);

BeforeWorker(async()=>{
    const allureResultsPath = path.resolve("../../allure-results");
    if(fs.existsSync(allureResultsPath)){
        await fs.emptyDir(allureResultsPath);
        console.log("Cleared allure-results folder before test run");
        }else{
            await fs.mkdir(allureResultsPath);
            console.log("created alure-results folder");
        }
});

AfterWorker(async ({$workerInfo})=>{
    console.log("After all scenarios in this worker have completed.");
});

AfterScenario(async ({$testInfo})=>{
    console.log(`Scenario completed with status: ${$testInfo.status}`);
})

