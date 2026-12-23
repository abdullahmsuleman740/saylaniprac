import express from 'express'
import authroute from './routes/authroutes.js'
import userRoutes from './routes/usersroutes.js'
import connectDB from './db/db.js'
import dotenv from 'dotenv'


const app = express()
const PORT = 5500
app.use(express.json())
dotenv.config()

app.get("/api/health",(req, res) => {
    res.status(201).json({
        status:"true",
        message:"health is good"
    })
    next()
})


//  authentication
app.use("/api/auth",authroute)
// course
app.use("/api/users",authroute)
app.use("/api/user",userRoutes)


// users
app.listen(PORT,() =>{
    console.log(`SERVER IS LISTENING ON PORT ${PORT}`);
    connectDB()
})
