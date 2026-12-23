import express from 'express';
import { signup } from '../controller/usercontroller.js';

const userRoutes = express.Router();

// user routes -->

userRoutes.post("/signup",signup)


export default userRoutes