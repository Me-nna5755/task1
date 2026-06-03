
import {env} from "../../../config/env.service.js"

export const errorresponse=({
    status= 400 ,
    message = "something went wrong",
    extra = undefined
}={})=>{
    throw new Error(message, {cause:{status,extra}});
  //  causeاما  بتاع جافا نفسها بيجي من غير causeالايرور اللي بتعملوا ثرو مختلف عن اللي بيجي من جافا اسكريبت نفسها عندك في ثرو بتمسكه من   
}

export const badrequecterror= ({message='bad request' , extra=undefined}={})=>{
return errorresponse({status:400 , message :message ,extra:extra})
}


export const notfoundexption= ({message='not found error' , extra=undefined}={})=>{
return errorresponse({status:404 , message :message ,extra:extra})
}

export const configexception= ({message='conflict error' , extra=undefined}={})=>{
return errorresponse({status:409 , message :message ,extra:extra})
}

export const unAutherizedexption= ({message='unAutherized error' , extra=undefined}={})=>{
return errorresponse({status:401 , message :message ,extra:extra})
}

export const forrbiddenexption= ({message='forrbidden error' , extra=undefined}={})=>{
return errorresponse({status:403 , message :message ,extra:extra})
}


export const golpalHandlingerror= (err,req, res,next)=>{
    console.log(err.stack ,"from error stack");
    const mod = env.mod == "dev"
    console.log(mod);
 //   console.log(env.mod);
//console.log(typeof env.mod);
  // console.log(err.cause); 

   const status = err.status ? err.status :err.cause ? err.cause.status:500
  const defultmessage = "somrthing went wrong"
  const displayerrorrmessage = err.message || defultmessage
   res.status(status ).json({
    message: mod ? displayerrorrmessage :defultmessage  ,  //"error"
 stack :mod ? err.stack : null, //mod ? null : err.stack,    
     data:err.message})
}