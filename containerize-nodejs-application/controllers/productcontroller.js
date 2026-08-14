import Product from "../models/product.js";

export async function createProduct(req,res){

    if(req.user==null){// check if user is authenticated
        res.status(401).json({message:"unauthorized"})
        return
    }
    if (!req.user.isAdmin){// check if user is admin
        res.status(403).json({message:"only admin can create product"})
        return
    }
    try{
        const existingProduct = await Product.findOne({ productId: req.body.productId });
        if (existingProduct!=null) {
            res.status(400).json({ message: "Product with this ID already exists" })
            return
        }// check if product with same productId already exists
        const newProduct = new Product(req.body);
        await newProduct.save()// save the new product to the database
        res.status(201).json({message : "product created successfully"})
    }catch(error){
        res.status(500).json({message:error.message})
    }
}

export  async function getAllProducts(req,res){
    try{
        if(req.user!=null && req.user.isAdmin){
         const product = await Product.find()
         return res.json(product)// if admin, return all products including unavailable ones
        }
        else{
            const product = await Product.find({isAvailable:true})
            res.json(product)// if not admin, return only available products
        }

     } catch(error){
        res.status(500).json({message:error.message})
     }
 }
  export async function deleteproduct(req, res) {
    if (req.user != null && req.user.isAdmin) {
        try {
            const product = await Product.findOne({ productId: req.params.productId });
            if (product == null) {
                res.status(404).json({ message: "product not found" });
                return;
            }
            await Product.deleteOne({ productId: req.params.productId }); // also fixed below
            res.status(200).json({ message: "product deleted successfully" });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    } else {
        res.status(403).json({ message: "only admin can delete product" });
    }
}

export async function updateProduct(req, res) {
    if(req.user != null && req.user.isAdmin){// check if user is authenticated and is admin
        try{
            if(req.body.productId != null){// check if productId is being updated
                res.status(400).json({message:"productId cannot be updated"})
                return
            }
            await Product.updateOne({productId:req.params.productId},req.body) // update the product with the given productId using the data in req.body
            res.status(200).json({message:"product updated successfully"})

        }catch(error){// catch any errors that occur during the update process
            res.status(500).json({message:error.message})
        }
    }
    else{
        res.status(403).json({message:"only admin can update product "})// if user is not authenticated or not admin, return 403 Forbidden
    }
}

export async function getProductById(req,res){
    try{
        const product = await Product.findOne({productId:req.params.productId})// find the product with the given productId

        if(product==null){// if product is not found, return 404 Not Found
            res.status(404).json({message:"product not found"})
            return
        }
        if(product.isAvailable){// if product is available, return the product
            res.json(product)
        }else{// if product is not available, check if user is admin
            if(req.user!=null && req.user.isAdmin){
                res.json(product)
            }else{
                res.status(403).json({message:"only admins can view unavailable products"})
                return
            }
        }

    }catch(error){// catch any errors that occur during the process
        res.status(500).json({message:error.message})
    }
}


