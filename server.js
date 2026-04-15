const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

app.post("/chat", async (req, res) => {
    // Standardize input for checking commands
    const userMessage = req.body.message.toLowerCase().trim();

    // --- CUSTOM COMMAND LAYER (10 COMMANDS) ---
    const commands = {
        "hi": "Hello Learner! 👋 I am your SK AI Assistant. How can I guide you in your coding journey today?",
        "hello": "Hi there! Ready to master a new skill? Ask me about HTML, CSS, JavaScript, or Python!",
        "/status": "🚀 All systems operational. Backend is connected to MongoDB and AI services are active.",
        "/help": "Available Commands:\n1. hi - Start a conversation\n2. /status - Check system health\n3. /courses - List available courses\n4. /progress - How to track progress\n5. /clear - Instructions to reset chat\n6. /dark - Toggle theme help\n7. /profile - Manage your data\n8. /contact - Support info\n9. /about - About this platform\n10. /tips - Coding study tips",
        "/courses": "We currently offer 3 tracks:\n📚 HTML & CSS (Beginner)\n📜 JavaScript (Intermediate)\n🐍 Python (Advanced)",
        "/progress": "You can see your progress bars on the 'My Courses' page. They update as you complete modules!",
        "/clear": "To clear your session, go to Settings ⚙️ and click 'Reset All Settings'.",
        "/about": "SK Learning Path is an AI-powered educational dashboard designed to help students track and master web development.",
        "/tips": "Tip 1: Practice coding daily.\nTip 2: Build small projects.\nTip 3: Use my chat to debug your errors!",
        "/contact": "Need human help? Reach out to support at support@sklearning.com"
    };

    // Check if the message matches a command exactly
    if (commands[userMessage]) {
        return res.json({ reply: commands[userMessage] });
    }

    // --- AI LOGIC FOR GENERAL QUESTIONS ---
    try {
        const response = await fetch("http://127.0.0.1:5500/courses.html", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { 
                        role: "system", 
                        content: "You are a helpful coding assistant for SK Learning Path. Use Markdown for code blocks. Be encouraging and concise." 
                    },
                    { role: "user", content: req.body.message } // Send original message to AI
                ]
            })
        });

        const data = await response.json();
        res.json({ reply: data.choices[0].message.content });

    } catch (error) {
        res.json({ reply: "⚠️ AI Connection Error. Please ensure your backend server is running and API key is valid." });
    }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));