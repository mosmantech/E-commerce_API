const errorHandler = (err, req, res, next) => {
    if (err.name === "ValidationError") {
        return res.status(422).json({ status: "fail", message: err.message});
    }

    if (err.code === 11000) {
        const feild = Object.keys(err.keyValue || {})[0] || "Data";
        const value = err.keyValue ? err.keyValue[feild] : '';

        return res.status(409).json({
            status: "fail",
            message: `This ${value} is really exists`
        });
    }
    return res.status(500).json({status: "error", message: err.message || "Something is wrong"});
}

module.exports = errorHandler;