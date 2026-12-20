import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String},
    price: {
        amount: { type: Number, required: true },   // in paise
        currency: { type: String, default: "INR" }
    }
})


export default mongoose.model("Product", productSchema);