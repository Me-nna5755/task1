
import mongoose from "mongoose";

const userschema = new mongoose.Schema({
    fullname:{
        type: String,
        required:true
    },
    email :{
        type : String ,
        required:true ,
        unique: true 
     },
     password:{
        type : String,
        required : true 
     } 
// ,
// createdAt: {
//  type: Date,
//  default: Date.now
// }   بتعمل نفس الغرضtimestampsحبيت اكتفي ب 
  },{timestamps:true , strictQuery:true})  //strict:true >> يفلتر 

export const usermodel =mongoose.model('users' , userschema)