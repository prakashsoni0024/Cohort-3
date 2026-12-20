const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongo_uri);
        console.log("Mongodb connected very successfully");
    } catch (error) {
        console.log("error while connecting db", error);
    }
}

module.exports = connectDB;