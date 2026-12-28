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

export { resendOTP }