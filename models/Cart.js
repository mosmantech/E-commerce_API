const mongoose = require("mongoose");
const Products = require("./Product.js");

const cartSchema = mongoose.Schema({
    userId: {type: String, required: true, unique: true},
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number,min: [0, "Invalid number of products"], default: 1}
    }],
    totalPrice: {
        type: Number,      
    }
}, {
    timestamps: true
});

const cart = mongoose.model("Cart", cartSchema);
module.exports = cart;