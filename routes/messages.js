// =====================================
// MESSAGES ROUTES (Contact enquiries)
// =====================================

const express = require("express");
const router = express.Router();
const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// POST /api/messages — submit a contact enquiry
router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ error: "Name, email and message are required" });
        }

        const result = await pool.query(
            `INSERT INTO messages (name, email, subject, message, is_read)
             VALUES ($1, $2, $3, $4, FALSE) RETURNING *`,
            [name, email, subject || null, message]
        );

        res.status(201).json({
            message: "Enquiry received",
            messageId: result.rows[0].id,
        });
    } catch (err) {
        console.error("Submit message error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// GET /api/messages — list all messages (owner only)
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM messages ORDER BY created_at DESC"
        );
        res.json({ messages: result.rows });
    } catch (err) {
        console.error("Get messages error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// PATCH /api/messages/:id/read — mark as read
router.patch("/:id/read", async (req, res) => {
    try {
        const result = await pool.query(
            "UPDATE messages SET is_read = TRUE WHERE id = $1 RETURNING *",
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Message not found" });
        }
        res.json({ message: result.rows[0] });
    } catch (err) {
        console.error("Mark read error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE /api/messages/:id
router.delete("/:id", async (req, res) => {
    try {
        await pool.query("DELETE FROM messages WHERE id = $1", [req.params.id]);
        res.json({ message: "Message deleted" });
    } catch (err) {
        console.error("Delete message error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
