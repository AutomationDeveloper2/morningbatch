import {expect, test} from "@playwright/test"
test("keyboardmethods",async({page})=>{
await page.goto("https://demoapps.qspiders.com/ui?scenario=1")
await page.locator("#name").click()
await page.keyboard.type("amruta")

// await page.locator("#email").focus()
// await page.keyboard.insertText("abc@gamil.com")

await page.keyboard.press("Control+A")
await page.keyboard.press("Control+C")
await page.keyboard.press("Tab")
await page.keyboard.press("Control+V")

await page.keyboard.down("Tab")
await page.keyboard.up("Tab")
await page.keyboard.type("amruta@123")
})

