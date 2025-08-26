import express from "express";
import { saveProduct  , fetchAllPRoduct ,fetchProductByID , searchQueryParameter} from "../Controller/ProductController.js";
import { auth } from "../middlewere/auth.js";

const router = express.Router();

router.post("/saveProduct" ,auth, saveProduct);
router.get("/fetchProduct" ,auth, fetchAllPRoduct);
router.get("/fetchByID/:id" ,auth, fetchProductByID);
router.get("/search" ,auth,searchQueryParameter);
export default router;