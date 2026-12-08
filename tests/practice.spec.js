const {test,expect,page} = require("@playwright/test");

test("printing all the links in the page",async ({page})=>{
    page.go
    await page.goto("https://www.selenium.dev/documentation/");
    const links = page.locator("a");
    await links.first().waitFor();
    // console.log(await links.allTextContents())
    for (let i = 0;i<(await links.count());i++){
        console.log(await links.nth(i).getAttribute("href"));
    }


})

test("print the tittle of the page",async ({page})=>{
    await page.goto("https://www.selenium.dev/documentation/");
    console.log(await page.title());
})
test("print the item in the list of the page",async ({page})=>{
    await page.goto("https://www.google.com/");
    await page.locator("[aria-label='Search']").fill("Satya");
    const Items = page.locator("ul .sbct");
    await Items.first().waitFor();
    for(let i = 0;i<(await Items.count());i++){
        if((await Items.nth(i).textContent()).includes("Satya Nadella")){
            await Items.nth(i).click();
        }
    }
    await page.pause();
})

test.only("calander handling",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
   await page.goto("https://www.selenium.dev/documentation/");
   const navs = await page.locator("nav div ul .nav-item a[class=nav-link]");
   for(let i=0;i<(await navs.count());i++){
    const [newPage] =await Promise.all([context.waitForEvent("page"), navs.nth(i).press("Control+Enter")]);
    console.log(await newPage.title());
    await newPage.close()
    
   }
   await page.pause();
   
    
    
})
