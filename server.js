const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Roblox AI Builder is online!");
});

app.post("/build", async (req, res) => {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({
            error: "اكتب أمر البناء"
        });
    }

    res.json({
        message: "تم استلام أمر البناء",
        prompt: prompt,
        parts: []
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("AI Builder server running on port " + PORT);
});
