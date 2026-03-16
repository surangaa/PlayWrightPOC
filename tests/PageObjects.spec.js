const {test,expect} = require('@playwright/test');
const {POManager} = require('../pageobjects/POManager');
const datafiles = JSON.parse(JSON.stringify(require('../tests/utils/placeOrderTestData.json')));


for(const data of datafiles)
{
test.only(`first test2 for ${data.productName}`, async ({page})=>
{

   // const email = "sue@gmail.com";
   // const passWord ="Anshika@1234"
   // const productName = "ADIDAS ORIGINAL";

   const Country = " Sri Lanka";

   const poManager = new POManager(page);

   const loginpage =  poManager.getLoginPage();
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

   await loginpage.validLogin(datafiles.email,datafiles.passWord);

   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();

   const dashboard =  poManager.getDashboardPage();
   await dashboard.searchProduct(datafiles.productName);
   await dashboard.navigateToCart();

   await page.locator("div li").first().waitFor();

   const bool = await page.locator('h3:has-text("ADIDAS ORIGINAL")').isVisible();
   expect(bool).toBeTruthy();

   await page.locator("text=Checkout").click();
   await page.locator("[placeholder*='Country']").pressSequentially("Sri", { delay: 150 }) ;
   const options = page.locator(".ta-results");

   await options.waitFor();
   const dropdownCount = await options.locator('button').count();

   for(let i=0; i< dropdownCount; ++i){
    const text = await options.locator('button').nth(i).textContent();
    if(await text===Country){
        await options.locator('button').nth(i).click();
        break;
    }
   }

   await expect(page.locator(".user__name [type='text']").first()).toHaveText(datafiles.email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);

  await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

    



});
}


    