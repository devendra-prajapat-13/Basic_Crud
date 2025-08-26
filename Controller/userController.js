import { User } from "../model/userModel.js";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";
import jwt from "jsonwebtoken";
import { trusted } from "mongoose";
import nodemailer from "nodemailer";

export const SignUP = async (request , response , next)=>{
     try{

          const errors = validationResult(request);
          if (!errors.isEmpty())
             return response.status(400).json({ error: "BadRequest", errorMessages: errors.array() });

          let {name , email , password , contact } = request.body;

          const saltKey = await bcrypt.genSalt(12);
          password = await bcrypt.hash(password , saltKey);

          const saveUser = await User.create({name , email , password , contact});
          if(!saveUser)
             return response.status(400).json({error:"user not signUp"});
          await sendEmail(name , email);
          return response.status(201).json({message:"SignUp Success || open gmail and verified account " , saveUser});
     }
     catch(err)
     {
         console.log(err);
         return response.status(500).json({error:"Internal server error "});
     }
}

export const signIn = async (request, response, next) => {
  try {
    let { email, password } = request.body;

    let newuser = await User.findOne({email});

     if (!newuser) {
        return response.status(404).json({ message: "User not found" });
       }


     if(!newuser.isVerified)
          return response.status(401).json({error:"account is not verifed || unAuthorized user "});
    
       let pass = await bcrypt.compare(password, newuser.password);

       if (!pass) {
          return response.status(400).json({ message: "Invalid credentials" });
       }

       const token = genrateToken(newuser.id, newuser.email);
     //   response.setHeader("Authorization", `Bearer ${token}`);
       return response.status(200).json({  message: "Login success",user: newuser,token});
  }
   catch (err) 
   {
      console.log(err);
      return response.status(500).json({ error: "internal server error" });
  }
};

export const updateUser = async(request , response , next)=>{
      try{
            const {id} = request.params;
            const update = await  User.findByIdAndUpdate({_id:id} , {$set:request.body});
            if(!update)
            {
                return response.status(404).json({error:"User not updated"});
            }

            return response.status(200).json({message:"user data update "});

      }
      catch(err)
      {
          console.log(err);
          return response.status(500).json({error:"Internal server error "});
      }
}

export const logout = (request , response , next)=>{
      
}

export const findeUserByID = async(request , response , next)=>{
       try{
            const {id} = request.params;

            const findUser = await User.findById({_id:id});
            if(!findUser)
                return response.status(404).json({error:"User not found "});
            return response.status(200).json({message:"user find " , findUser});
       }
       catch(err)
       {
           console.log(err);
           return response.status(500).json({error:"Internal server error"});
       }
}

export const fetchUser = async(request , response , next)=>{
     try{
          let user = await User.find();
          if(!user)
              return response.status(404).json({error:"Users not found "});
           
          return response.status(200).json({message:"all user fetch", user});
     }
     catch(err)
     {
        console.log(err);
        return response.status(500).json({error:"internla server error"});
     }
}

export const deleteUser = async(request , response , next)=>{
      try{
           const {id} = request.params
           const DeleteUser = await User.deleteOne({_id:id});
           
           if(!DeleteUser)
           {
               return response.status(404).json({error:"user not found"});
           }

           return response.status(200).json({message:"user deleted "});
      }
      catch(err)
      {
         return response.status(500).json({error:"Internal server error "});
      }
}

export const updateProfile = async(request  , response , next)=>{
     try{

           const user = await User.findOne({_id:request.user.userID});
           if(!user)
               return response.status(404).json({error:"user not found"});
          console.log(request.file);
           user.profile.image = request.file.filename??user.profile.image;
           user.profile.address = request.body.address??user.profile.address;
           user.name  = request.body.name??user.name;
           user.contact = request.body.contact??user.contact;
           user.save();
           return response.status(200).json({message:"Profile updated "});
     }
     catch(err)
     {
           console.log(err);
           return response.status(500).json({error:"internal server error"});
     }
     
}

export const verifyAccount =async(request , response , next)=>{
     try{
           let {email} = request.body;
          let result = await User.updateOne({email} , {$set:{isVerified:true}});
          return response.status(201).json({message:"Account Verified Success " , result});
     } 
     catch(err)
     {
         console.log(err);
         return response.status(501).json({message:"Internal server error "});
     }

}

const sendEmail = (name , email)=>{ 
      return new Promise((resolve , reject)=>{
           let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: process.env.EMAIL_ID,
              pass: process.env.EMAIL_PASSWORD
            }
          });
          
          let mailOptions = {
            from: process.env.EMAIL_ID,
            to: email,
            subject: 'Account Verify Email ',
            html: `<h4>Dear ${name}</h4>
            <p>Thank you for Registration. To verify your account, please click on the button below:</p>
            
            <form method="post" action="http://localhost:3000/verifyAccount">
                <input type="hidden" name="email" value="${email}" />
                <button type="submit" 
                    style="background-color:blue; color:white; width:200px; border:none; border:1px solid grey; border-radius:10px; padding:10px; font-size:16px;">
                    Verify
                </button>
            </form>
            
            <p>                                       
              <h6 style="font-size:20px"><b>Thank You</b></h6>
              <p>BridgeFix Private ltd. </p>
            </p>
         `

          };
          
          transporter.sendMail(mailOptions, function(error, info){
            if (error) {
               reject(error);
            } else {
              resolve(info);
            }
    });

})
}

const genrateToken = (userID , email)=>{
     const payload = {userID:userID , email:email};
     const token =  jwt.sign(payload , process.env.secrrateKey)
     // console.log(token);
     return token
}





