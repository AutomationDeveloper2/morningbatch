import {expect, test} from "@playwright/test"
test("click",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0")
// await page.locator("#btn").click()
// await expect(page.locator(".text-green-600")).toContainText("You selected");

await page.goto("https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1")
// await page.locator("#btn_a").click({button:'right',clickCount:2,delay:1000})
// await page.locator("//div[text()='Yes']").click()

let box=await page.locator("#btn_a").boundingBox()
await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{button:"right"})
await page.locator("//div[text()='Yes']").click()
})
test("doubleclick",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2")
// await page.locator("#btn_a").click({clickCount:2})
await page.locator("#btn_a").dblclick()

let box=await page.locator("#btn_a").boundingBox()
//await page.mouse.click(box!.x+box!.width/2,box!.y+box!.height/2,{clickCount:2})
await page.mouse.dblclick(box!.x+box!.width/2,box!.y+box!.height/2)
await expect(page.locator(".text-green-600")).toContainText("You selected");
})
test("click and hold",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
// await page.locator("#circle").hover()
let circle=await page.locator("#circle").boundingBox()
await page.mouse.move(circle!.x+circle!.width/2,circle!.y+circle!.height/2)
await page.mouse.down()
await page.waitForTimeout(2000)
await page.mouse.up()
await page.waitForTimeout(2000)
})
test("drag and drop", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
    //drag to
    let source=page.locator("//div[text()='Mobile Charger']")
    let target=page.locator("//div[text()='Mobile Accessories']/parent::div")
    await source.dragTo(target)
    await page.waitForTimeout(2000)

    //case2 hover,down,up
    await page.locator("//div[text()='Laptop Charger']").hover()
    await page.mouse.down()
    await page.locator("//div[text()='Laptop Accessories']/parent::div").hover()
    await page.mouse.up()
    await page.waitForTimeout(2000)

    //casee move,down,up
    page.locator("//div[text()='Mobile Cover']").hover()
    await page.mouse.down()
    let target1=await page.locator("//div[text()='Mobile Accessories']/parent::div")
    .boundingBox();
    await page.mouse.move(target1!.x+target1!.width/2,target1!.y+target1!.height/2)
    await page.mouse.up()
     await page.waitForTimeout(2000)
});
test.only("scrolling",async({page})=>{
// await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
// //mouse.wheel
// await page.mouse.wheel(0,1000)
// await page.mouse.wheel(0,-500)

// //scrollIntoviewIfneeded
// await page.goto("https://doodles.google/")
// await page.locator("#monthDropdown").scrollIntoViewIfNeeded()

await page.goto("https://yonobusiness.sbi.bank.in/yonobusinesslogin")

await page.waitForTimeout(10000)
await page.locator("//a[@role='button']").nth(2).click()
await page.waitForTimeout(20000)
})

