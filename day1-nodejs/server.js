let http = require("http");

let server = http.createServer((req, res) => {
    console.log("hello");
    res.end("its me ..");
});

server.listen(3000, ()=>{
    console.log("server is running on port 3000")
})