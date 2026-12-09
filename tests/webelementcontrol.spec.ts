import {Locator, test} from "@playwright/test"
test("fill",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("#small-searchterms").fill("mobile")
await page.waitForTimeout(3000)
await page.locator("#small-searchterms").fill("hello")
await page.waitForTimeout(3000)
})
test("type",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("#small-searchterms").type("mobile")
await page.waitForTimeout(3000)
await page.locator("#small-searchterms").type("hello")
await page.waitForTimeout(3000)
})
test("clear and click",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("#small-searchterms").type("mobile")
await page.waitForTimeout(3000)
await page.locator("#small-searchterms").clear()
await page.locator("#small-searchterms").fill("laptop")
await page.click(".button-1.search-box-button")
await page.waitForTimeout(3000)
})
test("innerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let text:string =await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText()
// console.log(text)
let alltext:Locator = page.locator("//h2[@class='product-title']")
//console.log(alltext)
//console.log(await alltext.nth(2).innerText())
let count=await alltext.count()
for(let i=0;i<count;i++){
console.log(await alltext.nth(i).innerText())
}
})
test("textcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// let text:string =await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").textcontent()
// console.log(text)
let alltext:Locator = page.locator("//h2[@class='product-title']")
//console.log(alltext)
//console.log(await alltext.nth(2).textcontent())
let count=await alltext.count()
for(let i=0;i<count;i++){
console.log(await alltext.nth(i).textContent())
}
})
test("allinnerText",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext:Locator = page.locator("//h2[@class='product-title']")
console.log(await alltext.allInnerTexts())
})
test("alltextcontent",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext:Locator = page.locator("//h2[@class='product-title']")
console.log(alltext)
//console.log(await alltext.allTextContents())
})
test("all",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let alltext :Locator[]= await page.locator("//h2[@class='product-title']").all()
for(let a of alltext){
   console.log(await a.innerText()) 
}
})
test("inputvalue",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("#small-searchterms")
await textfield.fill("hello")
console.log(await textfield.inputValue())
})
test("getAttribute",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("#small-searchterms")
console.log(await textfield.getAttribute("type"))
console.log(await textfield.getAttribute("class"))
console.log(await textfield.getAttribute("id"))
})
test("isvisible",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[aria-label='Password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img:Locator= page.locator("//img[@alt='Sauce Labs Backpack']")
await page.waitForTimeout(2000)
console.log(await img.isVisible())
})
test("isenabled",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123567")
let button=page.locator("[aria-label='Log In']")
console.log(await button.isEnabled())
})
test("isdisabled",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.locator("[name='email']").fill("amruta")
await page.locator("[name='pass']").fill("123")
let button=page.locator("[aria-label='Log In']")
console.log(await button.isDisabled())
})
test("iseditable",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let textfield= page.locator("#small-searchterms")
console.log(await textfield.isEditable())
})

test("check and checkboxes",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
await page.locator("#female").check()
await page.waitForTimeout(2000)
//checkboxes
await page.locator("#tuesday").check()
await page.locator("#saturday").check()
await page.waitForTimeout(2000)
await page.locator("#tuesday").uncheck()
await page.locator("#saturday").uncheck()
})
test("ischeck",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")
//radio
console.log(await page.locator("#female").isChecked())//false
await page.locator("#female").check()
console.log(await page.locator("#female").isChecked())//true
})
test.only("waitfor",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[aria-label='Password']").fill("secret_sauce")
await page.locator(".submit-button").click()
let img:Locator= page.locator("//img[@alt='Sauce Labs Backpack']")
await page.locator("//img[@alt='Sauce Labs Backpack']").
waitFor({state:'visible',timeout:2000})
console.log(await img.isVisible())
})