import {test,expect} from  "@playwright/test"
test("single iframe",async({page})=>{
 await page.goto("https://ui.vision/demo/webtest/frames/")
//  //page.frame
//  let frame1=page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1'})
//  await frame1!.locator("[name='mytext1']").fill("amruta")

//page.framelocator
// let frame1=page.frameLocator("//frame[@src='frame_1.html']")
// await frame1!.locator("[name='mytext1']").fill("amruta")

//contentframe
// let frame1=page.locator("//frame[@src='frame_1.html']").contentFrame()
// await frame1!.locator("[name='mytext1']").fill("amruta")


//mutiple iframe'

//neste iframe
let parentframe=page.frameLocator("//frame[@src='frame_3.html']")
let innerframe=parentframe.locator("//iframe").contentFrame()
await page.waitForTimeout(5000)
let radiobtn= innerframe.locator("#i6")
await radiobtn.click()
await expect(radiobtn).toBeChecked()
})