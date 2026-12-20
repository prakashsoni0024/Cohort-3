const express = require("express")
const app = express();
const userRoute = require("./routes/user.route");
const cors = require("cors");

app.use(cors( {
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());

app.use("/user", userRoute);


module.exports = app