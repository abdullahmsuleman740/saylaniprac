import nodemailer from 'nodemailer';
import { services } from 'nodemailer/lib/well-known/services.js';
import dotenv from 'dotenv'

dotenv.config()

const emailconfig = {
    service: 'gmail',
    auth: {
        user: process.env.POTRAL_EMAIL,
        pass: process.env.POTRAL_PASSWORD,
    },
};

async function sendEmailOTP(mail,otp) {
    
    const transporter = nodemailer.createTransport(emailconfig);


    const mailOptions = {
        from: process.env.POTRAL_EMAIL,
        to: mail,
        subject: 'OTP Verification',
        text: `your OTP is ${otp}`,
    };

   try {
    await transporter.sendMail(mailOptions);
    return `OTP sent to ${mail} via email`;


} catch (error) {
    throw `Error sending OTP to ${mail} via email: ${error}`;
}
}

export { sendEmailOTP };





    


