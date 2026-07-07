const errorHandler = require("../middleware/errorHandler.js");
const sendSuccess = require("../utils/success_response.js");
const asyncHandler = require("../utils/asyncHandler.js");
const AppError = require("../utils/appError.js");
const Product = require("../models/Product.js");

const GetAll = asyncHandler(async (req, res, next) => {
    const { category, minPrice, maxPrice } = req.query;
    let queryFilter = {};

    if (category) {
        queryFilter.category = category;
    }
    if (minPrice || maxPrice) {
        queryFilter.price = {};
        if (minPrice) queryFilter.price.$gte = Number(minPrice);
        if (maxPrice) queryFilter.price.$lte = Number(maxPrice);
    }

    const allProducts = await Product.find(queryFilter).populate("category", "name");

    return sendSuccess(res, 200, "Products retrieved successfully", allProducts);
});

const Create = asyncHandler(async (req, res, next) => {
    const { name, price, stock, category } = req.body;
    const newProduct = await Product.create({ name, price, stock, category });
    return sendSuccess(res, 201, "Product created successfully", newProduct);
});

const GetSingle = asyncHandler(async (req, res, next) => {
    const product = await Product.findById(req.params.id).populate("category", "name");
    if (!product) {
        return next(new AppError("Product not found", 404));
    }
    return sendSuccess(res, 200, "Product retrieved successfully", product);
});


const Update = asyncHandler(async (req, res, next) => {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!product) {
        return next(new AppError("Product not found", 404));
    }
    return sendSuccess(res, 200, "Product updated successfully", product);
});


const Delete = asyncHandler(async (req, res, next) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
        return next(new AppError("Product not found", 404));
    }
    return sendSuccess(res, 200, "Product deleted successfully", null);
});

module.exports = { Create, GetAll, GetSingle, Update, Delete };