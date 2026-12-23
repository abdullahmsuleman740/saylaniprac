import { json } from 'body-parser';
import express from 'express'
import morgan from 'morgan';
import dotenv from 'dotenv';
import { log } from 'node:console';

dotenv.config()
const app = express();
// const PORT = 5500;

app.use(express.json())
app.use(morgan('tiny'))

// middleware work class 5
app.use((req,res,next) => {
    // console.log(req);
    console.log("mera phela middleware--->");
    next();
})


app.use((req,res,next) => {
    // req.requestedtime = new Date()
    // console.log(req);
    console.log("mera doosra middleware--->");
    next();
})




//  used as database

let users = [
    {
        emial: "abdullah@gmail.com",
        username: "abdullah"
    },
    {
        emial: "usman@gmail.com",
        username: "usman"
    },
    {
        emial: "ali@gmail.com",
        username: "ali"
    }

]

// FIRST STEP OF CRUD
// CREATE
app.post("/user", (req, res) => {

    const data = req.body;

    if (data) {
        users.push(data)

    }
    if (!data) {
        return res.status(404).json({
            status: "false",
            message: "user not found"
        })
    }




    res.status(200).json({
        status: "true",
        message: "user added sucsessfully"
    })
})

// for read
app.get("/user", (req, res) => {
    res.status(200).json({
        status: "true",
        data: users,
        time: req.requestedtime
    })

})


// FOR SINGLE USER

app.get("/user/:username", (req, res) => {
    const { username } = req.params;


    let findusers = users.find((users) => {
        if (users.username == username) {
            return users
        }
    })

    res.status(200).json({
        status: "true",
        message: "single user data found",
        data: findusers
    })

})


// for update 
app.put("/user/:username",(req, res) => {

    const body = req.body;
    const {username} = req.params;

    users = users.map((user) => {
        if(user.username == body.username){
            return user = body
        }
        return user 
    })


res.status(200).json({
    status : "true",
    message : "updated user succsesfully"
})
}

)


// for delete
app.delete ("/user/:username",(req, res) => {

    const {username} = req.params;

    users = users.filter((user) => user.username != username)


res.status(200).json({
    status : "true",
    message : "updated user succsesfully"
})
}

)



// FOR env changes
app.listen(process.env.PORT ,(req, res) => {
    console.log(`server is working on port ${process.env.PORT}`);

})

