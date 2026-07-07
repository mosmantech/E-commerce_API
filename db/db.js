const config = require("../config/config.js");
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI)
        console.log("Connected to DataBase successfully.");
    } catch (err) {
        console.log(`Database connection error: ${err.message}`);
        process.exit(1);
    }

}

module.exports = connectDB;