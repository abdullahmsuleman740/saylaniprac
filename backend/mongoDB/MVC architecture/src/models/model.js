import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name:String,
    email:{
        type : String,
        required: true,
        unique : true
    },
    password:{
        type : String,
        required: true,
        minLength : [8,"Password must be greater than 8"]
    }
})


const user = mongoose.model("user",userSchema)
export default user