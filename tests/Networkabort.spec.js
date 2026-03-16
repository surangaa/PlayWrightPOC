
const {test,expect} = require('@playwright/test');


test('first test', async ({browser})=>
{
    //chrome browser - plugins /cookies
    const context = await browser.newContext();
    const page = await context.newPage(); 
    page.route('**/*.{jpg,png,jpeg}', route=>route.abort())
    page.on('request',request=> console.log(request.url()));


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    const userName = page.locator('#username');
    const carTitle = page.locator(".card-body a");
    await userName.fill("rahulshetty");
    await page.locator('[type="password"]').fill("learning");
    await page.locator('#signInBtn').click();

    console.log(await page.locator('[style="display: block;"]').textContent());
    const errorMsg = await page.locator('[style="display: block;"]').textContent();
    await expect(page.locator('[style="display: block;"]')).toContainText(errorMsg);


    await userName.fill("");
    await userName.fill("rahulshettyacademy")
    await page.locator('#signInBtn').click();

    await carTitle.first().textContent();
    await carTitle.nth(1).textContent();
    const allTitles = await carTitle.allTextContents();
    console.log(allTitles);



})