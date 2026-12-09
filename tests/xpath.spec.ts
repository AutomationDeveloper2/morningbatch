import {test} from "@playwright/test"
test("xpathByAttribute",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click()
await page.waitForTimeout(2000)
})
test("xpathByText",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[aria-label='Password']").fill("secret_sauce")
await page.locator(".submit-button").click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
await page.waitForTimeout(2000)
})
test("xpathBycontains",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[contains(@role,'search')]").fill("iphone")
await page.locator("//input[contains(@id,'nav')]").click()
await page.locator
("//span[contains(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]")
.first().click()
await page.waitForTimeout(2000)
})
test("xpathByMultipleAttribute",async({page})=>{
await page.goto("https://en.wikipedia.org/wiki/Main_Page")
await page.locator("//input[@placeholder='Search Wikipedia' and @title='Search Wikipedia [alt-f]']").
fill("hello")
await page.waitForTimeout(2000)
})

test("xpathBysurrounding",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/gift-cards")
    await page.locator
    ("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click()
    await page.waitForTimeout(2000)
})
test("xpathBystarts-with",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone")
await page.locator("//input[starts-with(@id,'nav')]").click()
await page.locator
("//span[starts-with(text(),'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]")
.first().click()
await page.waitForTimeout(2000)
})
test.only("xpathByindex",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
// await page.locator("(//input[@value='Add to cart'])[4]").click()
// await page.locator("(//input[@value='Add to cart'])[last()]").click()
//  await page.locator("(//input[@value='Add to cart'])[position()=1]").click()
await page.locator("(//a[normalize-space(text())='Books'])[1]").click()
await page.waitForTimeout(3000)
})
test.only("xpathByaxes",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
await page.locator("//input[@id='small-searchterms']").fill("mobile")
await page.locator
("//input[@id='small-searchterms']/following-sibling::input").click()
await page.waitForTimeout(3000)
})