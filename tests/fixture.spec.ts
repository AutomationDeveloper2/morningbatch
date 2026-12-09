import {test} from "@playwright/test"
test("pagefixture",async({page})=>{
await page.goto("https://www.instagram.com/")
await page.waitForTimeout(2000)

await page.goto("https://demowebshop.tricentis.com/")
await page.waitForTimeout(2000)
})
test("browserfixture",async({browser})=>{
let context1 =await browser.newContext()
let page1=await context1.newPage()
await page1.goto("https://demowebshop.tricentis.com/")

let context2 =await browser.newContext()
let page2=await context2.newPage()
await page2.goto("https://www.instagram.com/")
await page2.waitForTimeout(3000)
})
test("contextfixture",async({context,browserName})=>{
console.log(browserName)
let page1=await context.newPage()
await page1.goto("https://demowebshop.tricentis.com/")

let page2=await context.newPage()
await page2.goto("https://www.instagram.com/")
await page2.waitForTimeout(3000)
})
