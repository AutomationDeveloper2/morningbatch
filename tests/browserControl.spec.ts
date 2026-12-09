import {chromium, test} from "@playwright/test"
test("browsercontrols",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
let size=page.viewportSize()
console.log(size);
await page.setViewportSize({width:800,height:500})
let size1=page.viewportSize()
console.log(size1);
await page.waitForTimeout(3000)
let titleofapp:string=await page.title();
let urlofapp:string=page.url()
console.log(titleofapp)
console.log(urlofapp)
})
test("context",async({browser})=>{
let context1=await browser.newContext()
let page1=await context1.newPage()
await page1.goto("https://demowebshop.tricentis.com/")
console.log(await context1.cookies())

await page1.waitForTimeout(3000)
let context2=await browser.newContext()
let page2=await context2.newPage()
await page2.goto("https://www.instagram.com/")
console.log(await context2.cookies())
await page2.waitForTimeout(3000)
})
test("instnace",async()=>{
   let browser= await chromium.launch();
  let context=await browser.newContext()
  let page=await context.newPage();
  await page.goto("https://www.instagram.com/")
})
test.only("screenhot",async({page})=>{
await page.goto("https://www.instagram.com/")
//await page.screenshot({path:"screenshot/instaSS.png"})
let time=new Date().getTime();
await page.screenshot({path:`screenshot/instaSS_${time}.png`})
})