import express from 'express'
import { createProduct, getAllProducts,deleteproduct,updateProduct ,getProductById } from "../controllers/productcontroller.js"




const productRouter = express.Router()

productRouter.get("/:productId", getProductById)// connect the read function
productRouter.post("/", createProduct)// connect the create function
productRouter.get("/", getAllProducts)// connect the read function

productRouter.get("/search",(req,res)=>{
    res.json({message:"search product"})
})// connect the search function        
productRouter.delete("/:productId", deleteproduct)// connect the delete function
productRouter.put("/:productId", updateProduct)// connect the update function 

export default productRouter