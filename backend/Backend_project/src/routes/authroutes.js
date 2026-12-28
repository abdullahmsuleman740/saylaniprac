import express from 'express';
import { resendOTP , verifyOTP } from '../controller/authcontroller.js';

const authRoutes = express.Router();

authRoutes.post("/resend-otp", resendOTP)
authRoutes.post("verify-otp", verifyOTP)

authRoutes.get("/test", (req, res) => {
    res.send("Auth route working");
});

export default authRoutes;