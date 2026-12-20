let http = require("http");

const server = http.createServer((req, res) => {
    console.log("Request received");
    res.end("maine tumhari request receive kar li hai");
    
});

server.listen(3000, () => {
    console.log("Server is listening on port 3000");
}
);