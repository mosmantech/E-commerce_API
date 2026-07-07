const express = require("express");
const mongoSanitize = require("express-mongo-sanitize");
const errorHandler = require("./middleware/errorHandler.js");

const categoryRoute = require("./routes/categoryRoute.js");
const productRoute = require("./routes/productRoute.js");
const cartRoute = require("./routes/cartRoute.js");

const app = express();
app.use(express.json());


app.use("/api/categories", categoryRoute);
app.use("/api/products", productRoute);
app.use("/api/cart", cartRoute);

app.get('/api/test', (req, res) => {
    res.json({ status: "success", message: "إكسبريس شغال تمام والمشكلة في ملفات الـ routes!" });
});

app.get('/', (req, res) => res.send('API is running...'));

app.use(errorHandler);

module.exports = app;