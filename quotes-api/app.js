const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

const pool = new Pool({
    host: process.env.DB_HOST || "db",
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || "quotesdb",
    user: process.env.DB_USER || "quotesuser",
    password: process.env.DB_PASSWORD
});

const defaultQuotes = [
    "Believe in yourself and all that you are.",
    "Great things take time. Keep going.",
    "Success begins with small steps.",
    "Dream big and work hard.",
    "Never stop learning and growing."
];

async function initializeDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS quotes (
            id SERIAL PRIMARY KEY,
            quote TEXT NOT NULL
        )
    `);

    const result = await pool.query(
        "SELECT COUNT(*) FROM quotes"
    );

    if (parseInt(result.rows[0].count) === 0) {
        for (const quote of defaultQuotes) {
            await pool.query(
                "INSERT INTO quotes (quote) VALUES ($1)",
                [quote]
            );
        }
        console.log("Default quotes inserted successfully.");
    }
}

app.get("/quote", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT quote FROM quotes ORDER BY RANDOM() LIMIT 1"
        );

        res.json({
            success: true,
            quote: result.rows[0].quote
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not fetch quote"
        });
    }
});

app.post("/quote", async (req, res) => {
    try {
        const { quote } = req.body;

        if (!quote || typeof quote !== "string" || !quote.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid quote"
            });
        }

        const result = await pool.query(
            "INSERT INTO quotes (quote) VALUES ($1) RETURNING *",
            [quote.trim()]
        );

        res.status(201).json({
            success: true,
            message: "Quote added successfully",
            data: result.rows[0]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not save quote"
        });
    }
});

app.get("/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.json({
            status: "healthy",
            service: "quotes-api",
            database: "connected"
        });
    } catch (error) {
        res.status(503).json({
            status: "unhealthy",
            database: "disconnected"
        });
    }
});

async function startServer() {
    try {
        await initializeDatabase();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Quotes API running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database initialization failed:", error);
        process.exit(1);
    }
}

startServer();