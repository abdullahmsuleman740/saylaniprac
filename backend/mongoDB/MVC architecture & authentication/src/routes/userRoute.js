import express from 'express';
import { getAllusers } from '../controller/getAllusers.js';


const userRoute = express.Router()


userRoute.get("/login",getAllusers)


export default userRoute