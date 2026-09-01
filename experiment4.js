const http = require("http");

const server = http.createServer((req,res)=>{
res.write("Hello,Welcome to Node.js!");
res.end();
});

server.listen(4000,()=>{
    console.log("server is running on port 4000")
});


