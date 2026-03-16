
class LoginPage 
{
  constructor (page)
 {
   this.page = page;
   this.userEmail =  page.locator("#userEmail");
   this.passWord =  page.locator("#userPassword");
   this.SignIn =  page.locator("[value='Login']");
 }

//  async goToURL(){
//     await this.page.goTo("https://rahulshettyacademy.com/client/#/auth/login");
//  }

 async validLogin(email,passWord)
 {
    await this.userEmail.fill(email);
    await this.passWord.fill(passWord);
    await this.SignIn.click();
 }
}

module.exports = {LoginPage};
