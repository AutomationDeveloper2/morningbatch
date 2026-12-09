import {Locator, test,expect} from "@playwright/test"
import loginpage  from "../pages/loginpage"
import data from "../testdata/login.json"
import dotenv from "dotenv"
dotenv.config({override:true})
test("login+pom",async({page})=>{
let lp=new loginpage(page)
await page.goto(process.env.URL!)
await lp.username.fill(process.env.USERNAME!)
await lp.password.fill(process.env.PASSWORD!)
await lp.loginbutton.click()
})
test("login+pom+ddt",async({page})=>{
let lp=new loginpage(page)
await page.goto(data.url)
await lp.username.fill(data.username)
await lp.password.fill(data.password)
await lp.loginbutton.click()
})

test("login+pommethod+ddt",async({page})=>{
let lp=new loginpage(page)
await lp.loginmethod(data.url,data.username,data.password)
})
