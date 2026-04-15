const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Temporary database
let users = [];

// ================= REGISTER =================
app.post("/register", (req, res) => {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
        return res.json({ message: "All fields required ❌" });
    }

    // Check existing user
    const existing = users.find(u => u.email === email);
    if (existing) {
        return res.json({ message: "User already exists ❌" });
    }

    users.push({ name, email, phone, password });

    res.json({ message: "Registration successful ✅" });
});

// ================= LOGIN =================
app.post("/login", (req, res) => {
    const { input, password } = req.body;

    const user = users.find(u =>
        (u.email === input || u.phone === input) && u.password === password
    );

    if (!user) {
        return res.json({ message: "Invalid credentials ❌" });
    }

   res.json({ message: "Registration successful ✅" });
});

// ================= START SERVER =================
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});