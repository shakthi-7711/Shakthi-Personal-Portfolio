
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to Shakthi's Portfolio Backend!");
});

app.get("/api/projects", (req, res) => {
    res.json([
        {
            name: "TravelMate",
            description: "Travel website"
        },
        {
            name: "Voice-Based Email System",
            description: "Accessibility project"
        },
        {
            name: "Personal Portfolio",
            description: "My portfolio website"
        }
    ]);
});

// Contact form API
app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please fill in all fields."
        });
    }

    console.log("New Contact Message:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    res.json({
        success: true,
        message: "Your message was received successfully!"
    });
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
