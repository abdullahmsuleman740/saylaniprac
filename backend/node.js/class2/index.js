import express from 'express'

const app = express()



app.use(express.json())
app.get("/",(req, res) => {
    console.log("request -->",req);
    res.status(200).send("succsesfully request hit")

    
})

app.put("/edit-user",(req, res) => {
    console.log("request -->",req.body);
    res.status(200).send("succsesfully user updated")

    
})

app.delete("/delete-user",(req, res) => {
    
    res.status(200).send("delete user succsesfully")
    
})





app.post("/signup",(req, res) => {
    console.log("request -->",req.body);
    res.status(200).send("succsesfully user hit")

    
})


app.listen(5500,() => {
    console.log("server is runing");
    
})

