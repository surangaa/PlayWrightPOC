class APIUtils {
  
    constructor(apiContext, payLoad){
       this.apiContext = apiContext;
       this.payLoad = payLoad;
    }

    async getToken () {
        //login API
    const loginResponse = await this.apiContext.post(
      'https://rahulshettyacademy.com/api/ecom/auth/login',
      {
        data: this.payLoad
      }
    )
    const loginreponseJson = await loginResponse.json();
    const token = loginreponseJson.token;
    console.log(token);
    return token;
  }

  async CreateOrder(orderPayload){
    let repsonse = {};
    repsonse.token = await this.getToken();
     //Order API
     const orderResponse = await this.apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
        data: orderPayload,
        headers: {
          'Authorization': repsonse.token,
          'Content-Type': 'application/json'
        }
      })
    
     const orderResponseJson = await orderResponse.json()
     console.log(orderResponseJson);
     const orderId = orderResponseJson.orders[0];
     repsonse.orderId = orderId;
     return repsonse;
  }
}
module.exports ={APIUtils};