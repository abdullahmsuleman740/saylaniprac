import User from "../model/usermodel.js"


const getAllusers = async (req , res) => {
    try {

        // const query = req.query;

        const limit = req.query.limit * 1
        const page = req.query.limit * 1

        const skip = (page - 1) * limit
        // console.log("query --->",query);

        console.log("page -->",page);
        console.log("limit -->",limit);
        console.log("SKIP -->",skip);
        

        
        const allUsers = await User.find().limit(limit).skip(skip)


        return res.status(200).json({
        status:"true",
        message:"user found succsesfully",
        data :allUsers
       })
    } catch (error) {
        return res.status(401).json({
        status:"false",
        message: error.message
       })
    }

}


export {getAllusers}