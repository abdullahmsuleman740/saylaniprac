const http = require("http");
const url = require("url")

// for creating server

const server = http.createServer((req, res) => {
    console.log(req.url);

    if (req.url == "/shoes") {
        res.end("yelo shoes");
    }
    else if(req.url == "/users") {
        res.end("all users fetch");
    }
    
    else {
    res.end("server is working");
}

})

server.listen(5800, '127.0.0.1', () => {
    console.log("server is listening on port 5500");

})

