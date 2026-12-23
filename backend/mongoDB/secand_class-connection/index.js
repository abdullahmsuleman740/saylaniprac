import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from './model/user.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT

app.use(express.json())


const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database is runing");

    } catch (error) {
        console.log(error);
    }
}

connectDB()

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "true",
        message: "Health is good"
    })
})


app.get("/", (req, res) => {
    res.status(200).json({
        status: "true",
        message: "Hello from the server"
    })
})

app.post("/user", async (req, res) => {

    try {

       const userData = req.body;

       await User.create(userData);
        //     name: "Abdullah",
        //     age: 18,
        //     email: "abd@gmail.com",
        //     password: "abcdef"
        // } 

    // const user = new User(userData)

    // if(user){
    //     await user.save()
    // }
    } catch (error) {
        res.status(400).json({
            status: "false",
            message : error.message
        })

    }

    res.status(201).json({
        status: "true",
        message: "user added succsefully"
    })
})

app.listen(PORT, () => {
    console.log(`HELLO SERVER IS WORKING ON ${PORT}`);
})