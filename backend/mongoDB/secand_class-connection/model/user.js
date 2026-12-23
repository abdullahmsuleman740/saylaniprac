import mongoose from "mongoose";
import { type } from "node:os";


const userSchema = new mongoose.Schema({
    name : String,
    age : Number,
    email : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : [true, "password must required"]

    }

})

const usermodel = mongoose.model("user", userSchema)

export default usermodel