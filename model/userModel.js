import { response } from "express";
import mongoose from "mongoose";

const userSchema = mongoose.Schema({
     name:{
         type:String,
         required:true
     },
     email:{
        type:String,
        required:true,
        unique:true
     },
     password:{
         type:String,
         required:true
     },
     contact:{
         type:String,
         required:true,
         isNumeric:true
     },
     profile:{
        image:String,
        address:String
     },
     isVerified:{
        type:Boolean,
        default:false
     }

})

export const User = mongoose.model("userCollection" , userSchema);

