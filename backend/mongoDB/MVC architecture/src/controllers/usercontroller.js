import { errorres, succsesres } from "../utility/reponsehandler.js"
import user from "../models/model.js"
import jwt from "jsonwebtoken"


const getALLusers = async (req, res) => {
    try {
        const allusers = await user.find()
        if (allusers) {
            succsesres(200, true, "fetched all users", res, allusers)
        }
    } catch (error) {
        errorres(404, false, error.message, res)
    }

}

const updateUser = async (req, res) => {
    try {

        const token = req.headers.authorization && req.headers.authorization.split(" ")[1]
        console.log(token);


        if (!token) {
            return errorres(400, false, "no token found", res)

        }


        var decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN);

        console.log(decoded);

const UpdateUser = await user.findByIdAndUpdate(
    decoded.id,
    req.body,
    { new: true, runValidators: true }
)

console.log("Decoded ID:", decoded.id)
console.log("Request Body:", req.body)


console.log("Updated User:", UpdateUser)

        // if (!decoded) {
        //    return errorres(400, false, "no user found", res)
        // }
           

               return succsesres(
            200,
            true,
            "user update successfully",
            res,
            UpdateUser
        )


    } catch (error) {
        return errorres(400, false, error.message, res)
    }
}

export { getALLusers, updateUser }