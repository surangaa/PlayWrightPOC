const {test,expect,request} = require('@playwright/test');
let webContext;

test.beforeAll('before the test', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage(); 
    await page.goto("https://rahulshettyacademy.com/client");

   await page.locator("#userEmail").fill("anshika@gmail.com");
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await context.storageState({path: 'state.json'});
   webContext = await browser.newContext({storageState: 'state.json'});
})


test('first test', async ()=>
{

   const page = await webContext.newPage();
   await page.goto("https://rahulshettyacademy.com/client");

   const productName = "ADIDAS ORIGINAL";
   const Country = " Sri Lanka";
   const products = page.locator(".card-body");
   
   await page.locator(".card-body b").first().waitFor();

   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
   
   


})



    