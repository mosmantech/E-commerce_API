const errorHandler = require("../middleware/errorHandler.js");
const sendSuccess = require("../utils/success_response.js");
const asyncHandler = require("../utils/asyncHandler.js");
const AppError = require("../utils/appError.js");
const Cart = require("../models/Cart.js");

exports.addToCart = asyncHandler(async (req, res, next) => {
    try {
        const { userId, productId, quantity } = req.body;
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = await Cart.create({ userId, items: [{ product: productId, quantity }] });
        } else {
            const itemIndex = cart.items.findIndex(p => p.product.toString() === productId);
            if (itemIndex > -1) {
                cart.items[itemIndex].quantity += quantity;
            } else {
                cart.items.push({ product: productId, quantity });
            }
            await cart.save();
        }
        const populatedCart = await Cart.findById(cart._id).populate('items.product', 'name price');
        sendSuccess(res, 200, populatedCart, "Cart updated");
    } catch (err) { next(err); }
});

exports.getCart = asyncHandler(async (req, res, next) => {
    try {
        const userId = req.query.userId || req.body.userId;
        const cart = await Cart.findOne({ userId }).populate("items.product", "name price");
        if (!cart) {
            return sendSuccess(res, 200, { userId, items: [] }, "The cart is empty");
        }
        sendSuccess(res, 200, "The cart details have been shown", cart)
    } catch (err) { next(err); }
});

exports.clearCart = asyncHandler(async (req, res, next) => {
    try {
        const { userId } = req.body;
        const cart = await Cart.findOneAndUpdate({ userId }, { items: [] }, { new: true });
        sendSuccess(res, 200, "The cart has been deleted succesfully", cart);
    } catch (err) { next(err); }
});

exports.removeItem = asyncHandler(async (req, res, next) => {
    try {
        const { userId } = req.body;
        const { productId } = req.params;
        const cart = await Cart.findOne({ userId });
        if (!cart) {
            return next(new AppError("Cart not found", 404));
        }

        cart.items = cart.items.filter(p => p.product.toString() !== productId.toString());
        await cart.save();
        await cart.populate("items.product", "name price");
        sendSuccess(res, 200, "The product has been deleted from the cart", cart);
    } catch (err) { next(err); }
});