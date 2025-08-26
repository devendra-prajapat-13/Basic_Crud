import express from "express";
import { body } from "express-validator";
import { SignUP  , signIn , fetchUser , updateUser , findeUserByID , updateProfile , verifyAccount , deleteUser} from "../Controller/userController.js";
import multer from "multer";
const upload = multer({dest:"public"});
// const photos = multer({dest:"public/photos"});
const router  = express.Router();
import { auth } from "../middlewere/auth.js";

router.post("/signUp" , 
      body("name" , "name is required").notEmpty(),
      body("name", "only alphabets are allowed").matches(/^[A-Za-z\s]+$/),
      body("email" , "email is required ").notEmpty(),
      body("email" , "email is should be valid").isEmail(),
      body("password" , "password is required ").notEmpty(),
      body("password" , "password contain mininum 8 character ").isLength({ min: 8, max: 12 }),
      body("contact" , "contact is required ").notEmpty(),
      body("contact" , "only digite are allowed " ).isNumeric(),
    SignUP);

router.post("/signin",
       body("email" , "email is required ").notEmpty(),
      body("email" , "email is should be valid").isEmail(),
      body("password" , "password is required ").notEmpty(),
      body("password" , "password contain mininum 8 character ").isLength({ min: 8, max: 12 }), 
    signIn);

router.get("/fetch" , auth , fetchUser);
router.patch("/update/:id" , auth , updateUser);
router.get("/findbyId/:id" ,auth, findeUserByID);
router.patch("/profileUpdate" , auth , upload.single("image"), updateProfile);
router.post("/verifyAccount" ,verifyAccount);
router.delete("/deleteUser/:id" , deleteUser);

export default router; 
