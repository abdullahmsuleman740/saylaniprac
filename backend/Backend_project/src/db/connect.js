import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("database connected");
        
    } catch (error) {
        console.log(error.message);
        
    }
}

export {connectDB}