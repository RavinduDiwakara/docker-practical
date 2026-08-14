import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function createUser(req,res){

    try{
        const user=await User.findOne({email:req.body.email});

        if (user != null){
            res.json({message:"user already exists"})
            return 
        }

        const passwordHash = await bcrypt.hash(req.body.password,10);
        
        const newUser = new User({
            email: req.body.email,
            firstname: req.body.firstname,
            Lastname: req.body.Lastname,
            password: passwordHash
        });

        await newUser.save();
        res.json({message: "user created successfully"});

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }


}
// when user login, we will check if the user exists and if the password is correct
export async function loginUser(req,res){
    
    try{
        const email = req.body.email;
        const password = req.body.password;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (user==null) {  
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
             return res.status(401).json({ message: "Invalid password" });
        }else{
            // return res.status(200).json({ message: "Login successful", userId: user._id, email: user.email });{
            
            const token = jwt.sign(
                {email :user.email,
                    firstname :user.firstname,
                    lastname: user.lastname,
                    isAdmin: user.isAdmin,
                    isBlocked : user.isBlocked,
                    isEmailVerify : user.isEmailVerify,
                    image : user.image,
                    id:user._id
                 },
                 "secreatkey99!!!!"
        )
            res.json({message:"login successful", token: token ,isAdmin :user.isAdmin});
        
        }

 



    }catch(error){
        res.json({message: error.message});
    }
}