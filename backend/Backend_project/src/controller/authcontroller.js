import { succsesResponse } from "../utility/responsehanddler.js"
import user from '../model/usermodel.js'
import { v4 as uuidv4, v7 as uuidv7, validate, version } from 'uuid'
import { sendEmailOTP } from '../services/email.js'



const resendOTP = async (req, res, next) => {
    console.log("Controller hit!");
    console.log("Request Body:", req.body);

    try {

        // Your remaining code
        const body = req.body;

        if (!body.email) {
            throw new Error('Email Are Required')
        }

        const User = await user.findOne({ email: body.email })

        if (!User) {
            throw new Error('user not found')
        }

        User.otp = null
        User.otpExpiry = null

        const otpExpiry = Date.now() + 60000
        const otp = uuidv4().slice(0, 6);

        User.otp = otp
        User.otpExpiry = otpExpiry

        await User.save()
        console.log("database hogaya");


        const returnsendEmailOTP = await sendEmailOTP(body.email, otp)
        console.log("return -->", returnsendEmailOTP);

        return succsesResponse(200, true, `resendOTP to  ${returnsendEmailOTP}`, undefined, null, res)


    } catch (error) {
        next(error.message);

    }
}

// verify otp

const verifyOTP = async (req, res, next) => {
    
    console.log("Request Body:", req.body);

    try {

        // Your remaining code
        const body = req.body;

        if (!body.email || !body.otp) {
            throw new Error('OTP & Email Are Required')
        }

        const User = await user.findOne({ email: body.email })

        if (!User) {
            throw new Error('user not found')
        }

        if( User.otpExpiry < Date.now()){
            throw new Error("OTP is Expired!")

        }
        if( User.otp != body.otp){
            throw new Error("Invalid OTP")

        }

         if( User.otp === body.otp){
        User.otp = null
        User.otpExpiry = null 
        User.isEmailVerified  = true


        }


        await User.save()
        console.log("database hogaya verify ke baad");


       

        return succsesResponse(200, true, `verify OTP Succsesfully`, undefined, null, res)


    } catch (error) {
        next(error.message);

    }
}

const forgotPassword = async (req, res, next) =>{
    try {
        const sixcharacterpass = uuidv4().slice(0, 6);

        const {email} = req.body;

        let User;
        if(email){
           User =  await user.findOne({email: email})
        }



        if(!email){
            throw new Error("email is required")
        }

        const returnSendEmail = await sendEmailOTP(email, sixcharacterpass)

        User.ForgetPassword = sixcharacterpass

        succsesResponse(200,true,"email succsesfully send",)
        
    } catch (error) {
        next(error.message)
    }
}

export { resendOTP , verifyOTP ,  forgotPassword}