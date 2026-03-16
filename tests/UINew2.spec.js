const {test,expect} = require('@playwright/test');

test('first test', async ({browser})=>
{
    //chrome browser - plugins /cookies
    const context = await browser.newContext();
    const page = await context.newPage(); 
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");

   const email = "anshika@gmail.com";
   const productName = "ADIDAS ORIGINAL";
   const Country = " Sri Lanka";
   const products = page.locator(".card-body");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole("button","{name:'Login'}").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();

   await page.locator(".card-body").filter({hasText:"ADIDAS ORIGINAL"}).getByRole("button",{name:"Add To Cart"}).click();


   await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
 
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();
  

   await page.getByRole("button",{name:'Checkout'}).click();

   await page.getByPlaceholder("Select Country").pressSequentially("Sri", { delay: 150 }) ;
  await page.getByRole("button",{name:'Sri Lanka'}).click();
   

   await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.getByText("PLACE ORDER").click();
  await expect(page.getByText(" Thankyou for the order. ")).toBeVisible();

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

    



})



    