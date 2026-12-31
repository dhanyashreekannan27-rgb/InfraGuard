const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const QUOTES_URL =
    process.env.QUOTES_URL || "http://quotes-api:5000/quote";

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/quote", async (req, res) => {
    try {
        const response = await fetch(QUOTES_URL);
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not connect to Quotes API"
        });
    }
});

app.post("/api/quote", async (req, res) => {
    try {
        const response = await fetch(QUOTES_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not add quote"
        });
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Web service running on port ${PORT}`);
});