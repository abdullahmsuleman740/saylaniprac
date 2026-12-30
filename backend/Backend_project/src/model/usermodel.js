import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        minLength: [3, "Username must contain 3"]
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minLength: [8, "Minimmum 8 characters are required"]
    },
    role: {
        type: String,
        enum: {
            values: ["student", "admin"],
            message: "Only student or admin are roles to allowed"
        },
        default: "student"
    },
    age: {
        type: Number,
    },
    otp: {
        type: String,
    },
    otpExpiry: {
        type: Date,
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    forForgetPassword:{
        type:String,
    },
     ForgetPassword:{
        type:String,
    }
}, { timestamps: true }
)


const user = mongoose.model("users", userSchema)

export default user