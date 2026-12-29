
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const QUOTES_URL = process.env.QUOTES_URL || "http://localhost:5000/quote";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/quote", async (req, res) => {
  try {
    const response = await fetch(QUOTES_URL);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Could not connect to Quotes API"
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Web service running on port ${PORT}`);
});
