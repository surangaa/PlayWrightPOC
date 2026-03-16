const {test,expect} = require('@playwright/test');


test('calendar test', async ({page})=>
    {
        //chrome browser 
     await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
     const monthNumber ="6";
     const date ="15";
     const year ="2027";
     const expectArray = [monthNumber,date,year];

     await page.locator(".react-date-picker__inputGroup").click();
     await page.locator(".react-calendar__navigation__label").click();
     await page.locator(".react-calendar__navigation__label").click();
     await page.getByText(year).click();
     await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber-1)).click();
     await page.locator("//abbr[text()='"+date+"']").click();

     const inputs = await page.locator('.react-date-picker__inputGroup__input');
     for(let i=0; i<expectArray.length; i++){
        const value = await inputs.nth(i).inputValue(); 
        expect(value).toEqual(expectArray[i]);
     }




    
    })