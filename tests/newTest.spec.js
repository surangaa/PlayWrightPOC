const {test,expect} = require('@playwright/test');


test('new test', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        // await page.goto("http://google.com");
        // await page.goBack()
        // await page.goForward();

        await expect(page.locator("#displayed-text")).toBeVisible();
        await page.locator("#hide-textbox").click();
        await expect(page.locator("#displayed-text")).toBeHidden();

        await page.locator('#confirmbtn').click();
        page.on('dialog', dialog => dialog.accept());
       
        await page.locator('#confirmbtn').click();
        page.on('dialog', dialog => dialog.dismiss());

        await page.locator('#mousehover').hover()

        await page.pause();
    
    })


    test('new test 2', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  

        const framespage = await page.frameLocator("#courses-iframe");
        await framespage.locator("#name").fill("Suranga");

    })

    test('new test 3', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

        await expect(page.locator("#displayed-text")).toBeVisible();
        await page.locator('#displayed-text').screenshot({path: 'screenshot2.png'}); 
        await page.locator("#hide-textbox").click();
        await page.screenshot({path: 'screenshot.png'});
        await expect(page.locator("#displayed-text")).toBeHidden();

    
    })

    test('new test 4', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://www.flightaware.com/");
        expect(await page.screenshot()).toMatchSnapshot('landing.png');
       
    
    })



