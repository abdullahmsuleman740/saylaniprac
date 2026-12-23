// console.log("hello world");

import express from 'express'

const app = express()
const PORT = 5500

let user = []

app.use(express.json())

app.listen(PORT, () => {
    console.log(`server is working on ${PORT}`);
    
})
// get req
app.get("/",(req, res) => {
    res.status(200).send("server is working")

})

app.get("/health",(req, res) => {
    res.status(200).json({
        status : "true",
        Data : [1,2,3]
    })
})

// post req
app.post("/signup", (req, res) => {
    console.log("requset -->", req.body);
    
    if(req.body){
        user.push(req.body)
    }


    res.status(201).json({
        status : "True",
        message : "user sign up succsesfully",
        Data:user

    })
})


// delete req
app.delete("/delete-user",(req, res) => {
    res.status(200).json({
        status:"True",
        message:"user delete succsesfully"
    })

})

// edit-user req
app.put("/edit-user",(req, res) => {
    res.status(201).json({
        status:"false",
        message:"user edit succsesfully"
    })
})




