import mongoose from "mongoose";

const ProductSchema = mongoose.Schema({
       title:String,
       description:String,
       price:Number,
       discountPercentage:Number,
       rating:Number,
       stock:Number,
       brand:String,
       warrantyInformation:String,
       shippingInformation:String,
       availabilityStatus:String,
       thumbnail:String,
       reviews:[],
       images: [],
})

export const Product = mongoose.model("product" , ProductSchema);
