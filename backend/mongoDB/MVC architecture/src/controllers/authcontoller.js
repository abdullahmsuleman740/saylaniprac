import { log } from "console"
import { succsesres, errorres } from "../utility/reponsehandler.js";
import user from "../models/model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { sendEmailOTP } from '../services/email.js'
import { v4 as uuidv4 } from 'uuid';


const singup = async (req, res) => {
    try {
        const body = req.body
        console.log("body main request aayi hai", body);
        // database main data stored karne ka first method
        // await user.create(body);
        if (!body.email || !body.password || !body.name) {
            errorres(400, false, "ALL FEILDS ARE REQUIRED", res);
        }


        // code for bycript password
        bcrypt.genSalt(12, (err, salt) => {
            bcrypt.hash(body.password, salt, async function (err, hash) {
                // Store hash in your password DB
                const User = new user(body);
                User.password = hash
                await User.save()

                const otp = uuidv4().slice(0,6)
                
                sendEmailOTP(req.body.email,otp)
                succsesres(200, true, "user signup succsesfully", res);

            });
        });

        // database main data stored karne ka Secand method
}
    catch (error) {
        console.log(error);
        errorres(400, false, error.message, res);
    }
}
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return errorres(400, false, "Email and password required", res);
        }
        const userfind = await user.findOne({ email: email })

        if (!userfind) {
            return errorres(404, false, "User not found", res);
        }

        // Load hash from your password DB
        bcrypt.compare(password, userfind.password, (err, result) => {
            // res === true
            if (result) {
                // console.log("on seen hai...");

                const token = jwt.sign({
                    id: userfind._id,
                    email: userfind.email
                },
                    process.env.JWT_SECRET_TOKEN,
                    { expiresIn: 1 * 60 }
                );

                res.status(200).json({
                    status: "true",
                    meassage: "user login succsesfully",
                    token: token
                })

            }
            else {
                return errorres(404, false, `invalid credentials`, res);
            }
        });


        // (basically yeh code tab use hoga jab hum bcrypt password use nhi karengay!)
        // if (userfind.password !== password || userfind.email !== email) {
        //     return errorres(404, false, `invalid credentials`, res);
        // }





    } catch (error) {

    }
}

export { login, singup }