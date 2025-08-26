
import { response } from "express";
import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    try {

        const authHeader = req.headers["authorization"];
    
        if (!authHeader){
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];
       
        if (!token)
            return res.status(401).json({ error: "Unauthorized: Token not found" });
        const decode = jwt.verify(token, process.env.secrrateKey);
        console.log(decode);
        req.user = decode;
        next();
    } catch (err) {
        return res.status(401).json({ error: "Invalid token" });
    }
}