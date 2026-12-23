import express from 'express';
import dotenv from 'dotenv'
import cors from 'cors'
import authRoute from './routes/authRoute.js'
import connectDB from './db/connect.js';
import userRoute from './routes/userRoute.js';


dotenv.config()
const app = express();
const PORT = process.env.PORT || 5500

app.use(express.json())
app.use(cors("*"))

// routes

app.use("/api/auth", authRoute)
app.use("/api/users", userRoute)


app.listen(PORT, () => {
    console.log(`SERVER IS LISTENING ON ${PORT}`);
    connectDB()
})







