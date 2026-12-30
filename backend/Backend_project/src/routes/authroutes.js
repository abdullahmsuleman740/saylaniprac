import express from 'express';
import { resendOTP , verifyOTP , forgotPassword } from '../controller/authcontroller.js';

const authRoutes = express.Router();


authRoutes.post("/verify-otp", verifyOTP)
authRoutes.post("/resend-otp", resendOTP)
authRoutes.post("/forgot-password", forgotPassword)

authRoutes.get("/test", (req, res) => {
    res.send("Auth route working");
});

export default authRoutes;