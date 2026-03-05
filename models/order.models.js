const mongoose = require("mongoose")

const OrderSchema = new mongoose.Schema({
    items: [{
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Furniture",
            required: true,
        },
        quantity: Number,
        totalItemPrice: Number,
    }, ],
    totalPrice: {
        type: Number,
        required: true
    },
    totalDiscount: {
        type: Number,
        required: true
    },

    deliveryCharge: {
        type: Number,
        default: 0
    },

    totalAmount: {
        type: Number,
        required: true
    },

    address: {
        doorNo: String,
        street: String,
        city: String,
        state: String,
        pincode: String,
    },
}, {
    timestamps: true
});
const Order = mongoose.model("Order", OrderSchema);

module.exports = Order