const {test,expect} = require('@playwright/test');

test('first test', async ({browser})=>
{
    //chrome browser - plugins /cookies
    const context = await browser.newContext();
    const page = await context.newPage(); 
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

test('second test', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://google.com");
        console.log(await page.title());
        await expect(page).toHaveTitle("Google");

    
    })

    test('UI controls test', async ({browser})=>
    {
          //chrome browser - plugins /cookies
    const context = await browser.newContext();
    const page = await context.newPage(); 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

    const userName = page.locator('#username');
    const carTitle = page.locator(".card-body a");
    const pageLink = page.locator("[href*='documents-request']")
    const dropdown = page.locator("select.form-control");
    await userName.fill("rahulshettyacademy");
    await page.locator('[type="password"]').fill("learning");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    await page.locator("#okayBtn").click();

    await page.locator("#terms").click();
    await expect(page.locator("#terms").last()).toBeChecked();

    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

    await expect(pageLink).toHaveAttribute("class", "blinkingText");

    await page.locator('#signInBtn').click();
    //await page.pause();
    })

    test('context switching test', async ({browser})=>
    {
        //chrome browser 
    const context = await browser.newContext();
    const page = await context.newPage(); 
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
    console.log(await page.title());
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");

   const pageLink = page.locator("[href*='documents-request']");

   const [newPage] = await Promise.all
   ([ 
    context.waitForEvent('page'), //listen for any new pages opened
    pageLink.click()
   ])

   const text = await newPage.locator(".red").textContent();
   console.log(text);

    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());


    })


    