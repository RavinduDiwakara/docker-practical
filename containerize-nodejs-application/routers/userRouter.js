
import { createUser, loginUser } from "../controllers/usercontroller.js"
import express from "express"

const userRouter = express.Router()

userRouter.post("/", createUser)
userRouter.post("/login", loginUser)


export default userRouter