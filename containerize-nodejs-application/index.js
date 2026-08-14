import express from 'express'
import mongoose from 'mongoose'
import dns from "dns";
import jwt from "jsonwebtoken";
import userRouter from './routers/userRouter.js';
import productRouter from './routers/productroute.js';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config()

dns.setServers(["1.1.1.1","8.8.8.8"])

const mongoDBURI = process.env.MONGO_URI


mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("Connected to MongoDB successfully")
    }
).catch(
    (error)=>{
        console.log("Failed to connect to MongoDB:", error.message)
    }
)

const app = express()
//
app.use(        
    (req, res, next) => {
        const header = req.header("Authorization");
        console.log(header)

        if(header ==null){
            next()

        }else{
            const token = header.replace("Bearer ","").trim()
            
            console.log(token)
            jwt.verify(token, "secreatkey99!!!!",
                (error, decoded)=>{
                    if(error){
                        return res.status(401).json({message: "Invalid token: " + error.message})
                    }
                    req.user = decoded
                    next()
                }
            )

        }
        
}    
 
)
app.use( express.json() )//plugging the express json

app.use(cors())

app.use("/api/users", userRouter) //plugging the user router
app.use("/api/products", productRouter) //plugging the product router

app.get("/posts/:id", async (req, res) => {
    const { id } = req.params;

    try {
        const response = await fetch(
            `http://localhost:3000/api/products/${id}`
        );

        if (!response.ok) {
            return res.status(response.status).json({
                error: "Product not found"
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error("Error fetching product by id:", error);

        res.status(500).json({
            error: "Error fetching product by id"
        });
    }
});
app.listen(
    3000 ,
    ()=>{
        console.log('Server started successfully')
        console.log('Listening on port 3000')
    }
)
