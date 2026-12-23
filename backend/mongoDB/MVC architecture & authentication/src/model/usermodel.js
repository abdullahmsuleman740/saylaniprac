import mongoose from 'mongoose';
import { type } from 'node:os';
import { stringify } from 'node:querystring';


const userSchema = new mongoose.Schema({
    Username :{
        type:String,
        unique : true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        unique:true,
        required:true,
        minLength : [8,"password must be 8 characters"]
    },
       role:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true,
        minLength: [18,"age must be greater than 18"]
    }

})


const userModel = mongoose.model("users", userSchema)


export default userModel;