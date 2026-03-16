const { test, expect, request } = require('@playwright/test')
const {APIUtils}= require('./utils/APIUtils');
const payLoad = { userEmail: 'anshika@gmail.com', userPassword: 'Iamking@000' }
const orderPayload = {
  orders: [
    { country: 'Sri Lanka', productOrderedId: '68a961459320a140fe1ca57a' }
  ]
}
let response;


test.beforeAll(async () => {
  const apireq = await request.newContext();
  const apiUtils = new APIUtils(apireq, payLoad);
  response = await apiUtils.CreateOrder(orderPayload);
})

test('Security test', async ({ page }) => {

  await page.addInitScript(value => {
    window.localStorage.setItem('token', value)
  }, response.token)

  await page.goto('https://rahulshettyacademy.com/client')

  await page.locator("button[routerlink*='myorders']").click()

  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    route=>route.continue({
        url:'https://rahulshettyacademy.com/client/#/dashboard/order-details/691ad5085008f6a909247127'
    })
  )
  await page.locator("button:has-text('View')").first().click();
  await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");


})