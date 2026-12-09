import {expect, test} from "@playwright/test"
test("newtab",async({browser})=>{
  let context=await  browser.newContext()
  let parentpage=await context.newPage()
await parentpage.goto("https://testautomationpractice.blogspot.com/")

let [childtab]=await Promise.all([
    context.waitForEvent('page'),
    parentpage.locator("//button[text()='New Tab']").click()
])
 await expect(childtab).toHaveURL("https://www.pavantestingtools.com/")
 console.log(childtab.url())
 console.log(await childtab.title())
})

test("newwindow",async({browser})=>{
  let context=await  browser.newContext()
  let parentpage=await context.newPage()
await parentpage.goto("https://demoapps.qspiders.com/ui/browser?sublist=0")

let [childtab]=await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("//button[text()='view more']").first().click()
])
 await expect(childtab).
 toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")
})

test.only("mutiplewindow",async({browser})=>{
  let context=await  browser.newContext()
  let parentpage=await context.newPage()
await parentpage.goto("https://www.shoppersstack.com/products_page/70")

let [childwindows]=await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("#compare").click()
])
await parentpage.waitForTimeout(2000)
childwindows.waitForLoadState("load")
let allwindow= context.pages()
console.log(allwindow.length)

console.log(allwindow[0].url())
console.log(allwindow[1].url())
console.log(allwindow[2].url())
console.log(allwindow[3].url())

for(const pw of allwindow){
    const title=await pw.title()
    if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!")){
        await pw.setViewportSize({width:1366,height:768})
       let serachfild=  pw.locator("[placeholder='Search for Products, Brands and More']").first()
       serachfild.fill("iphone")
       await expect(serachfild).toHaveValue("iphone")
    }
}
})
