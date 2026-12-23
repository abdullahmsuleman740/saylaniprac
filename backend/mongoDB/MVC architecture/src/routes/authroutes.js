import express from 'express';
import { login, singup } from '../controllers/authcontoller.js';

const authroutes = express.Router()

authroutes.post("/signup", singup)
authroutes.post("/login", login)

export default authroutes