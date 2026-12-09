import {test} from "@playwright/test"
// test("test1",()=>{
// console.log("test1 executed");
// })
// test("test2",()=>{

//     console.log("test2 executed");
// })
// test.only("test3",()=>{
//     console.log("test3 executed");
// })

test.fail("Annoatation fail",async({page})=>{
    console.log("wrong url");
    await page.goto("https://demowebshop.tricentis.cm/")
    
})
test.fixme("fixme",async({page})=>{
     console.log("wrong url");
    await page.goto("https://demowebshop.tricentiscom/")
})

test("slow",async({page})=>{
    test.setTimeout(60000);
    await page.goto("https://demowebshop.tricentis.com/")
})
test.describe("login",async()=>{
    test("valid login feature",async({page})=>{
        console.log("valid login")
    })
     test("invalid login feature",async({page})=>{
        console.log("invalid login")
    })
})