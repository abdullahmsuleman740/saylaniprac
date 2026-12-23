import express from 'express'
import { getALLusers , updateUser } from "../controllers/usercontroller.js";

const userRoutes =  express.Router()

userRoutes.get("/",getALLusers)
userRoutes.put("/",updateUser)

export default userRoutes