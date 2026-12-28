import { succsesResponse } from "../utility/responsehanddler.js"
import user from '../model/usermodel.js'
import bcrypt from 'bcryptjs'
import { v4 as uuidv4, v7 as uuidv7, validate, version } from 'uuid'
import { sendEmailOTP } from '../services/email.js'

const signup = async (req, res, next) => {

    const body = req.body;

    const query = {$or : [{email:body.email},{username:body.username}]}

    try {
        if (!body.password || !body.email || !body.username) {
            throw new Error('All Feilds Are Required')
        }

        const AlreadyExistingUser = await user.findOne(query)

        if(AlreadyExistingUser){
            throw new Error('user already exist please try another email | username')
        }

        const userdata = new user(body);
        const otpExpiry = Date.now() + 60000
        const otp = uuidv4().slice(0,6);   

        const hashedPass = await bcrypt.hash(body.password, 12);

        userdata.password = hashedPass
        userdata.otp = otp
        userdata.otpExpiry = otpExpiry
        
        await userdata.save()

       const returnsendEmailOTP = await sendEmailOTP(body.email,otp)
        console.log("return -->",returnsendEmailOTP);
        

        return succsesResponse(200, true, `user signup succsesfully and ${returnsendEmailOTP}`, undefined, null, res)

    } catch (error) {
        next(error.message)
    }
}


export { signup }