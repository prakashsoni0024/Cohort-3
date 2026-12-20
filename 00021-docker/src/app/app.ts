import express from "express";
import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Hello, World!");
});


app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});


export default app;