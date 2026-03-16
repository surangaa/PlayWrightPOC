const { test, expect, request } = require('@playwright/test')
const {APIUtils}= require('./utils/APIUtils');

const payLoad = { userEmail: 'anshika@gmail.com', userPassword: 'Iamking@000' }
const orderPayload = {
  orders: [
    { country: 'Sri Lanka', productOrderedId: '68a961459320a140fe1ca57a' }
  ]
}
let response;
const fakePayload = {data:[],message:"No Orders"};

test.beforeAll(async () => {
  const apireq = await request.newContext();
  const apiUtils = new APIUtils(apireq, payLoad);
  response = await apiUtils.CreateOrder(orderPayload);
})

// test.beforeEach( ()=>{

// })

test('first test', async ({ page }) => {

  await page.addInitScript(value => {
    window.localStorage.setItem('token', value)
  }, response.token)

  await page.goto('https://rahulshettyacademy.com/client')

  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca",
    async route=>{
      //intercepting the response - API reponse -> hijack ---> browser 
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayload);
      route.fulfill({
        response,
        body,

      })


    }
  )
  await page.locator("button[routerlink*='myorders']").click()
  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
  console.log(await page.locator(".mt-4").textContent());

})
