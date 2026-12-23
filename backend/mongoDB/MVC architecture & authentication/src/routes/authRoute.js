import express from 'express';
import {signupcontroller} from '../controller/authcontroller.js'

const authRoute = express.Router()


authRoute.post("/signup",signupcontroller)


export default authRoute