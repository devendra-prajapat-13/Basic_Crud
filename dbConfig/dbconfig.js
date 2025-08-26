import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const  dbconnect = async() => {

await mongoose.connect(process.env.DBURL)
.then((result)=>{
      console.log("DataBase connected");
    })
.catch((err)=>{
    console.log(err);
    console.log("dataBase is not connected ");
});

}








