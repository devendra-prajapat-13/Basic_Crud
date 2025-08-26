import { response } from "express";
import { Product } from "../model/productModel.js";


export const saveProduct = async(request , response , next)=>{
      try{
            const productData = request.body;
            console.log(productData);
            if(!productData)
                return response.status(404).json({error:"Product not found "});
            
            const saveProduct = await Product.insertMany(productData);
            if(!saveProduct)
                return response.status(400).json({error:"Bad request || product not saved "})
          
            return response.status(200).json({message:"Product is saved successfully"});
      }
      catch(err)
      {
         console.log(err);
         return response.status(500).json({error:"Internal server error "});
      }
}

export const fetchAllPRoduct = async(request , response , next)=>{
    try{
           const product = await Product.find();
           if(!product)
              return response.status(404).json({error:"Product is not found "});
           return response.status(200).json({message:"Product found " , product});

    }
    catch(err)
    {
         console.log(err);
         return response.status(500).json({error:"Internla server error "});
    }
}

export const fetchProductByID = async(request ,response , next)=>{
      try{
            const {id} = request.params;
            const product = await Product.findOne({_id:id});
            if(!product)
                return response.status(404).json({error:"Product is not found"});
            return response.status(200).json({message:"Product found " , product});
      }
      catch(err)
      {
         console.log(err);
         return response.status(500).json({error:"internal server error "});
      }
}

export const searchQueryParameter = async(request , response , next)=>{
     try{
          const{title , minprice , maxprice } = request.query;

          let query = {};

          if(title)
             query.title = {$regex:title, $options:"i"};
          if(minprice || maxprice)
               query.price = {};
          if(minprice)
              query.price.$gte = minprice;
          if(maxprice)
              query.price.lte = maxprice;

          const result = await Product.findOne(query);

          if(!result)
             return response.status(404).json({error:"Product is not found "});
          return response.status(200).json({message:"Product found " , result});
     }
     catch(err)
     {
         console.log(err);
         return response.status(500).json({error:"Internal server error "});
     }

}

export const deleteProduct = async(request , response , next)=>{
     try{
          const {id} =  request.params
          const deleteProduct = await Product.deleteOne({_id:id});
          if(!deleteProduct)
             return response.status(404).json({error:"Product not found || not deleted "})
          return response.status(200).json({message:"Product deleted "});
     }
     catch(err)
     {
        console.log(err);
        return response.status(500).json({error:"Internal server error "});
     }
     
}




