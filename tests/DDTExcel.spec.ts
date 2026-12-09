import {test} from "@playwright/test"
import exceljs from "exceljs"
import path from "path"
test("single data",async()=>{
 let book=new exceljs.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
  let sheet =book.getWorksheet("singledata")
  let data=sheet!.getRow(2).getCell(1).toString()
   let data1=sheet!.getRow(2).getCell(2).toString()
    let data2=sheet!.getRow(2).getCell(3).toString()
   console.log(data)
    console.log(data1)
     console.log(data2)
})
test("single data with login",async({page})=>{
 let book=new exceljs.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
  let sheet =book.getWorksheet("singledata")
  let url=sheet!.getRow(2).getCell(1).toString()
   let username=sheet!.getRow(2).getCell(2).toString()
    let password=sheet!.getRow(2).getCell(3).toString()
     await page.locator("#user-name").fill(username)
     await page.locator("#password").fill(password)
     await page.locator("#login-button").click()
})

test.describe("mutipledata",async({page})=>{
const rowcount=4
for(let row=2;row<=rowcount;row++){
test.only(`mutiple data ${row}`,async()=>{
let book=new exceljs.Workbook()
 await book.xlsx.readFile(path.join(__dirname,"../testdata/data.xlsx"))
  let sheet =book.getWorksheet("mutipledata")
    let url=sheet!.getRow(row).getCell(1).toString()
   let username=sheet!.getRow(row).getCell(2).toString()
    let password=sheet!.getRow(row).getCell(3).toString()
     await page.locator("#user-name").fill(username)
     await page.locator("#password").fill(password)
     await page.locator("#login-button").click()
})
}
})