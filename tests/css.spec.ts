import {test} from "@playwright/test"
test("cssSelector",async({page})=>{
await page.goto("https://www.saucedemo.com/")
//id or tagname+id
await page.locator("#user-name").fill("amruta")
//await page.locator("input#user-name").fill("amruta")

//attribute or tagname+attribute 
await page.locator("[aria-label='Password']").fill("1q23456")
//await page.locator("input[aria-label='Password']").fill("23456")

//class or tagname+class
await page.locator(".submit-button").click()
//await page.locator("input.submit-button").click()
await page.waitForTimeout(2000)
})
test.only("absolute xpath",async({page})=>{
   await page.goto("file:///C:/Users/Qsp/Desktop/register.html")
   await page.locator('xpath=/html/body/form/input[3]').fill("abc@gmail.com")
   await page.waitForTimeout(2000)
})