
const express = require("express");

const app = express();
const PORT = 5000;

const quotes = [
  "Believe in yourself and all that you are.",
  "Great things take time. Keep going.",
  "Success begins with small steps.",
  "Dream big and work hard.",
  "Never stop learning and growing."
];

app.get("/quote", (req, res) => {
  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  res.json({
    success: true,
    quote: randomQuote
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "quotes-api"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Quotes API running on port ${PORT}`);
});
