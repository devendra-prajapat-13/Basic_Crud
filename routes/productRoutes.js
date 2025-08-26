import express from "express";
import { saveProduct  , fetchAllPRoduct ,fetchProductByID , searchQueryParameter , deleteProduct} from "../Controller/ProductController.js";
import { auth } from "../middlewere/auth.js";

const router = express.Router();

router.post("/saveProduct" ,auth, saveProduct);
router.get("/fetchProduct" , fetchAllPRoduct);
router.get("/fetchByID/:id" ,auth, fetchProductByID);
router.get("/search" ,auth,searchQueryParameter);
router.get("/deleteProduct" , deleteProduct)
export default router;