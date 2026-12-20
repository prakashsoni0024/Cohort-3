import _config from "./config.js";
import mongoose from "mongoose";


export const connectToDB = async () => {
    await mongoose.connect(_config.MONGO_URI)

    console.log("Connected to MongoDB");
}