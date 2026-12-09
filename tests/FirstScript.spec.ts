import {test,expect} from "@playwright/test"
test("verify the title of page",async({page})=>{
await page.goto("https://www.flipkart.com/")
await expect(page).toHaveTitle("Online Shopping India Mobile, Cameras, Lifestyle & more Online @ Flipkart.com")
let titleofpage:string =await page.title();
console.log(titleofpage)
})