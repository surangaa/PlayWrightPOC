const {LoginPage} = require('./LoginPage');
const {Dashboard} = require('./Dashboard');
const { test, expect, request } = require('@playwright/test');


class POManager {

  constructor (page)
 {
    this.page=page;
   this.LoginPage = new LoginPage(page);
   this.Dashboard = new Dashboard(page);
 }

 getLoginPage(){
    return this.LoginPage;
 }

 getDashboardPage(){
    return this.Dashboard;
 }


}

module.exports ={POManager};