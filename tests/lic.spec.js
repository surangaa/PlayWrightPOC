const {test,expect} = require('@playwright/test');


test('new test', async ({page})=>
    {
        //chrome browser 
        await page.goto("https://rahulshettyacademy.com/angularpractice/");
    
        await page.getByLabel('Check me out if you Love IceCreams!').check();
        await page.getByLabel('Employed').check();
        await page.getByLabel("Gender").selectOption("Female");
        await page.getByPlaceholder('Password').fill("abc123");
        await page.getByRole("button","Submit").click();
        const bool = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
        await expect(bool).toBeTruthy();
        await page.getByRole("Link", {name:"Shop"}).click();

        await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();

    
    })