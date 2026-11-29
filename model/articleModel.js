const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 5,
        trim: true,
        validate: {
            validator: (v) => /^[a-zA-Z\s]+$/.test(v),
            message: "title must contain only letters and spaces"
        }
    },
    content: {
        type: String,
        required: true,
        minlength: 20
    },
    author: {
        type: String,
        default: "Guest",
        lowercase: true
    }
}, {timestamps: true});

articleSchema.index({ title: "text", content: "text" });
const Article = mongoose.model("Article", articleSchema);

module.exports = Article;