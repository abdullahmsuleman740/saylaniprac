import User from "../model/usermodel.js";


const signupcontroller = async (req, res) => {
    try {
       const user = new User(req.body);
       await user.save();

       return res.status(200).json({
        status:"true",
        message:"user signup succsesfully"
       })



    } catch (error) {
        console.log(error.message);
        return res.status(401).json({
        status:"false",
        message: error.message
       })

    }
}



export {signupcontroller}