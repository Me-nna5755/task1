
import dotenv from "dotenv"
import path from "path"


dotenv.config({path :path.resolve("./config/.env")})
console.log(process.env.PORT ,"from env file");

const port = process.env.PORT
const databaseurl=process.env.DATABASEURL
const jwtkey = process.env.JWTKEY
const salt = process.env.SALT 


export const env ={
    port , //: process.env.PORT
    databaseurl,
    jwtkey ,
    salt 
}


