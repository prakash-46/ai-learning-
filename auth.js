const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

/* SIGNUP */
router.post("/signup", async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        user = new User({
            name,
            email,
            phone,
            password: hashedPassword
        });

        await user.save();

        res.json({ msg: "Signup successful" });

    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
});

/* LOGIN */
router.post("/login", async (req, res) => {
    try {
        const { input, password } = req.body;

        const user = await User.findOne({
            $or: [{ email: input }, { phone: input }]
        });

        if (!user) return res.status(400).json({ msg: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) return res.status(400).json({ msg: "Wrong password" });

        res.json({ msg: "Login successful", user });

    } catch (err) {
        res.status(500).json({ msg: "Server error" });
    }
});

module.exports = router;