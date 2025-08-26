import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
dotenv.config();
import { dbconnect } from "./dbConfig/dbconfig.js";
import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";

const app = express();

dbconnect();
app.use(express.json());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use("/" , userRouter);
app.use("/" , productRouter);
app.listen(process.env.port , ()=>{
     console.log("server started...");
});



