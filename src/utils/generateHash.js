import bcrypt from 'bcrypt'
import {env} from "../../config/env.service.js"

export const generatehash =async (plantext)=>{
   
   
   let encryptdata =await bcrypt.hash(plantext , +env.salt)
   console.log(env.salt);
   return encryptdata
}


export const comparehash =async (plantext,cybertext)=>{
   let ismatched =await bcrypt.compare(plantext ,cybertext)
   return ismatched
}