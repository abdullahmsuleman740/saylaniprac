import { json } from 'body-parser';
import express from 'express'
import { log } from 'node:console';

const app = express();
const PORT = 5500;

app.use(express.json())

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


app.get("/user", (req, res) => {
    res.status(200).json({
        status: "true",
        data: users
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











// 
app.listen(PORT, (req, res) => {
    console.log("server is working on 5500 port");

})




