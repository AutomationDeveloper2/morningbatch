import {test,expect} from  "@playwright/test"

test("auto-retrying-assertion",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
 //url
 await expect(page).toHaveURL("https://demowebshop.tricentis.com/")//pass
 //await expect(page).toHaveURL(/demowebshop/)

 //title
 await expect(page).toHaveTitle("Demo Web Shop")

 //tobevisible
 let logo=page.locator("[alt='Tricentis Demo Web Shop']");
 await expect(logo).toBeVisible()

 //tohavevalue
let textfield=page.locator("input#small-searchterms");
await textfield.fill("amruta playwright trainer")
await expect(textfield).toHaveValue("amruta playwright trainer")

//tocontaintext
await expect(page.getByRole("link",{name:'Register'})).toContainText("Regist")

//tohavetext
await expect(page.getByRole("link",{name:'Register'})).toHaveText("Register")

//tohavescreenhot
await expect(page).toHaveScreenshot("demo.png")
})

test("non-retrying-assertion",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
 let urlofappliaction:string=page.url()
 expect(urlofappliaction).toBe("https://demowebshop.tricentis.com/")

let titleofapp:string= await page.title()
expect(titleofapp).toBe("Demo Web Shop")

let text:string=await page.locator("//a[.='Register']").innerText()
expect(text).toBe("Register")

//tomatch
expect(text).toMatch(/Regist/)

//tocontain
expect(text).toContain("Regist")

//tobegreathan 
let countoflink:number=await page.locator("//a").count()
//expect(countoflink).toBeGreaterThan(500)

//tobetruthy 
let status=10
expect(status).toBeTruthy()

let name="amruta"
expect(name).toBeUndefined()
})
test("negation assertion",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
 await expect(page).not.toHaveURL("https://excalidraw.com/")

 let titleofapp:string= await page.title()
expect(titleofapp).not.toBe("De Web Shop")

})

test("soft assertion",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")
 await expect.soft(page).toHaveURL("https://demowebshop.trentis.com/")
 //tobevisible
 let logo=page.locator("[alt='Tricentis Do Web Shop']");
 await expect.soft(logo).toBeVisible()
 await expect.soft(page).toHaveTitle("Demo Wehop")
 let text:string=await page.locator("//a[.='Register']").innerText()
expect.soft(text).toBe("Rester")
})
test.only("custom messgae",async({page})=>{
 await page.goto("https://demowebshop.tricentis.com/")

 await expect(page,'page url is incorrect').toHaveURL("https://demowebshop.trentis.com/")

 let logo=page.locator("[alt='Tricentis Do Web Shop']");

 await expect(logo,'this logo is not visible on the page').toBeVisible()

 await expect(page,'page title is incorrect').toHaveTitle("Demo Wehop")

})

