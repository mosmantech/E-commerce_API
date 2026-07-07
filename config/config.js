require('dotenv').config();

if (!process.env.MONGO_URI) {
    throw new Error("Error in connection to database. Something worng");
}

const config = {
    PORT: process.env.PORT || 3000,
    MONGO_URI: process.env.MONGO_URI
}

module.exports = config;