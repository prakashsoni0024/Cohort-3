const express = require("express");
const fileRoute = require("./routes/fileroute");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("backend running successfully");
});

app.use("/file", fileRoute);

module.exports = app;