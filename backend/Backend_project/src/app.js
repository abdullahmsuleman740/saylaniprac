import express from 'express';
import dotenv from 'dotenv';
import { error } from 'node:console';
import { errorMiddleware } from './middleware/middleware.js';
import userRoutes from './routes/userRoutes.js';
import { connectDB } from './db/connect.js';
import authRoutes from './routes/authroutes.js';



dotenv.config()
const app = express()
const PORT = process.env.PORT ||  5500
app.use(express.json())


app.get("/",(req, res) => {
    res.status(200).json({
        status:"true",
        message:"Server is working"
    })
})

// body parsing middlewarew



// app.get("/test", (req, res) => {
//     res.send("Main app working");
// });




// user route
app.use("/api/users",userRoutes)

// auth route
app.use("/api/auth",authRoutes)


//  error middleware
app.use(errorMiddleware)




app.listen(PORT,() => {
    console.log(`Server is listening on ${PORT}`);
    connectDB()
    console.log(error.message);
    
})