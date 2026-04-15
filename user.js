const mongoose = require("../db");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    phone: String,
    password: String
});

module.exports = mongoose.model("User", userSchema);