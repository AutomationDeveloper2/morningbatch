import {Page,Locator} from "@playwright/test"
class loginpage{
    page:Page;
    username:Locator;
    password:Locator;
    loginbutton:Locator;
    assertion:Locator
    constructor(page:Page){
     this.page=page
     this.username= page.locator("#user-name")
     this.password= page.locator("#password")
     this.loginbutton= page.locator("#login-button")
     this.assertion=page.locator("//img[@alt='client brand banner']")
    }
     async loginmethod(url:string,username:string,password:string){
    await this.page.goto(url)
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
    }
}
export default loginpage