const mongoose =  require("mongoose");

const categorySchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Categroy name is required"],
        minlength: [3, "Please enter a name"],
        unique: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

const category = mongoose.model('Category', categorySchema);

module.exports = category;