import {test} from "@playwright/test"
test.use(
    {actionTimeout:30000}
)
test("autowait1",async({page})=>{
    page.setDefaultTimeout(20000)
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
await page.locator("//input[@name='username']").fill("Admin")
await page.locator("//input[@name='password']").fill("admin123")
await page.locator("//button[@type='submit']").click({timeout:2000})
})
test("autowait2",async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("[aria-label='Password']").fill("secret_sauce")
await page.locator(".submit-button").click()
await page.locator("//div[text()='Sauce Labs Backpack']").click()
})