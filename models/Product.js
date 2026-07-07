const mongoose = require("mongoose");
const category = require("./Category.js");
const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Product name is required"],
        trim: true,
    },
    price: {
        type: Number,
        min: [0, "Invalid price"]
    },
    stock: {
        type: Number,
        min: [0, "Invalid number of stock"]
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category"
    }
}, {
    timestamps: true
});

const product = mongoose.model("Product", productSchema);

module.exports = product;