const app = require("./app.js");
const connectDB = require("./db/db.js");
const config = require("./config/config.js");

connectDB();

app.listen(config.PORT, () => {
    console.log(`Listening on port ${config.PORT}`);
});