import { test, expect } from "@playwright/test";
test("screenshot",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let timestamp=Date.now()
await page.screenshot({path:'screenshot/demo'+timestamp+'.png'
    ,fullPage:true})

//webelement
let logo=page.getByAltText("Tricentis Demo Web Shop")
await logo.screenshot({path:'screenshot/logo'+timestamp+'.png'})
})


test.only("screenshotwithconfig",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user1")
await page.locator("[aria-label='Password']").fill("secret_sauce")
await page.locator("#login-button").click()
await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})