import {expect, test} from "@playwright/test"
test("elementbasedwait",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("shoes")
//await page.locator("//div[@role='row']",{hasText:'s for woman'}).waitFor()
//await page.locator("//div[@role='row']").first().waitFor({timeout:2000})
// await page.locator("//div[@role='row']").first().waitFor({state:'visible'})
await page.waitForSelector("//div[@role='row']")
let alltext:string[]=await page.locator("//div[@role='row']").allInnerTexts()
console.log(alltext)
})
test("pagebasedwait-waitfornavigation",async({page})=>{
await page.goto("https://the-internet.herokuapp.com/login")
await page.locator("#username").fill("tomsmith")
await page.locator("#password").fill("SuperSecretPassword!")
await Promise.all([
     page.waitForNavigation(),
     page.locator("[type='submit']").click()
])
await expect(page).toHaveURL(/secure/)
})

test("pagebasedwait-waitforloadstate",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#nav-cart-count").click()
// await page.waitForLoadState('domcontentloaded')
// await page.waitForLoadState('load')
await page.waitForLoadState('networkidle')
await expect(page).toHaveURL(/cart/)
})

test("pagebasedwait-wait for event",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.locator("#writeArea").fill("im downloding a file ")

let [downloadfile]=await Promise.all([
     page.waitForEvent('download'),
     page.locator("#downloadButton").click()
])
console.log(await downloadfile.path())
})


test("customwait",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("#nav-cart-count").click()
await page.waitForFunction(()=>{
      return document.readyState==='complete'
})
await expect(page).toHaveURL(/cart/)
})
test.only("customwait2",async({page})=>{
await page.goto("https://www.amazon.in/")
await page.locator("input#twotabsearchtextbox").fill("shoes")
await page.waitForFunction(()=>{
   let ele=  document.querySelectorAll(".s-suggestion-container")
   ele.length>1
})
let alltext:string[]=await page.locator("//div[@role='row']").allInnerTexts()
console.log(alltext)
})
