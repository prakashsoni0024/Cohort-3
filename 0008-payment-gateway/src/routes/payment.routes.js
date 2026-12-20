import express from "express"
import productModel from "../models/product.model.js"
import razorpayInstance from "../config/razorpay.js"
import paymentModel from "../models/payment.model.js"
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils.js"
import config from "../config/config.js"

const router = express.Router()


/**
 * @method POST
 * @route /api/payments/:productId/order
 * @description Create an order for the specified product with razorpay
 */
router.post("/:productId/order", async (req, res) => {
    try {
        const { productId } = req.params;

        console.log("1. Product ID:", productId);

        const product = await productModel.findById(productId);

        console.log("2. Found Product:", product);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        console.log("3. Creating Razorpay order...");

        const order = await razorpayInstance.orders.create({
            amount: product.price.amount * 100,
            currency: product.price.currency,
            receipt: `order_rcptid_${productId}`,
            notes: {
                productId: productId,
                productTitle: product.title,
            }
        });

        console.log("4. Razorpay order created:", order.id);

        const payment = await paymentModel.create({
            orderId: order.id,
            productId: productId,
            amount: product.price.amount,
            currency: product.price.currency,
            status: "pending",
        });

        console.log("5. Payment saved:", payment._id);

        return res.status(201).json({
            ...payment.toObject(),
            orderId: order.id,
            keyId: razorpayInstance.key_id
        });

    } catch (error) {
        console.error("Payment order error:", error);

        return res.status(500).json({
            message: "Failed to create payment order",
            error: error.message
        });
    }
});


/**
 * @method POST
 * @route /api/payments/verify
 * @description Verify the payment for the specified product with razorpay
 */
router.post("/verify", async (req, res) => {

    const { orderId, paymentId, signature } = req.body

    const payment = await paymentModel.findOne({
        orderId: orderId,
        status: "pending"
    })

    if (!payment) {
        return res.status(404).json({ message: "Payment not found or already verified" });
    }

    const isValid = validatePaymentVerification({
        order_id: orderId,
        payment_id: paymentId,
    }, signature, config.RAZORPAY_KEY_SECRET)

    if (!isValid) {
        return res.status(400).json({ message: "Invalid payment verification" });
    }

    await paymentModel.updateOne(
        { orderId: orderId },
        { $set: { status: "completed", paymentId: paymentId, signature: signature } }
    )

    /**
     * Update the payment status to "completed" and store the paymentId and signature.
     * write extra logic here if needed, such as notifying the user or updating related records.
     */


    return res.status(200).json({ message: "Payment verified successfully" });
})

export default router;