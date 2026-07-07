const mongoose = require("mongoose");
const Category = require("../models/Category.js");
const errorHandler = require("../middleware/errorHandler.js");
const sendSuccess = require("../utils/success_response.js");
const asyncHandler = require("../utils/asyncHandler.js");
const AppError = require("../utils/appError.js");


const Create = asyncHandler(async (req, res, next) => {
    const {name, description} = req.body;
    const newCategory = await Category.create({ name, description });
    return sendSuccess(res, 201, "Category created successfully", newCategory);
});

const GetAll = asyncHandler(async (req, res, next) => {
    const allCategories = await Category.find();
    return sendSuccess(res, 200, "Categories retrived successfully", allCategories);
});


const GetSingle = asyncHandler(async (req, res, next) => {
    const category = await Category.findById(req.params.id);
    if (!category) {
        return next(new AppError("Category not found", 404));
    }
    return sendSuccess(res, 200, "Category retrived successfully", category);
});


const Update = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
    });
    if (!category) {
        return next(new AppError("Category not found", 404));
    }
    return sendSuccess(res, 200, "Category updated successfully", category);
});


const Delete = asyncHandler(async (req, res, next) => {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
        return next(new AppError("Category not found", 404));
    }
    return sendSuccess(res, 200, "Category deleted successfully", null);
});

module.exports = { Create, GetAll, GetSingle, Update, Delete };