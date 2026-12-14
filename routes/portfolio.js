// =====================================
// PORTFOLIO ROUTES (Profile, Education, Experience, Projects, Documents)
// =====================================

const express = require("express");
const router = express.Router();
const { Pool } = require("pg");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// Multer config for document uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = path.join(__dirname, "../uploads");
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

// ---------- PROFILE ----------
// GET /api/profile
router.get("/profile", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM profiles ORDER BY updated_at DESC LIMIT 1");
        if (result.rows.length === 0) {
            return res.json({ profile: null });
        }
        res.json({ profile: result.rows[0] });
    } catch (err) {
        console.error("Get profile error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// PUT /api/profile
router.put("/profile", async (req, res) => {
    try {
        const {
            display_name,
            professional_title,
            location,
            profile_summary,
            email,
        } = req.body;

        const existing = await pool.query("SELECT id FROM profiles LIMIT 1");

        if (existing.rows.length === 0) {
            const result = await pool.query(
                `INSERT INTO profiles (user_id, display_name, professional_title, location, profile_summary, email)
                 VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
                [null, display_name, professional_title, location, profile_summary, email]
            );
            return res.json({ profile: result.rows[0] });
        }

        const result = await pool.query(
            `UPDATE profiles
             SET display_name = $1, professional_title = $2, location = $3,
                 profile_summary = $4, email = $5, updated_at = CURRENT_TIMESTAMP
             WHERE id = $6 RETURNING *`,
            [display_name, professional_title, location, profile_summary, email, existing.rows[0].id]
        );
        res.json({ profile: result.rows[0] });
    } catch (err) {
        console.error("Update profile error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// ---------- EDUCATION ----------
// GET /api/education
router.get("/education", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM education ORDER BY created_at DESC"
        );
        res.json({ education: result.rows });
    } catch (err) {
        console.error("Get education error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// POST /api/education
router.post("/education", async (req, res) => {
    try {
        const { qualification, institution, completion_year } = req.body;
        if (!qualification || !institution) {
            return res.status(400).json({ error: "Qualification and institution required" });
        }
        const result = await pool.query(
            `INSERT INTO education (user_id, qualification, institution, completion_year)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [null, qualification, institution, completion_year || null]
        );
        res.status(201).json({ education: result.rows[0] });
    } catch (err) {
        console.error("Add education error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE /api/education/:id
router.delete("/education/:id", async (req, res) => {
    try {
        await pool.query("DELETE FROM education WHERE id = $1", [req.params.id]);
        res.json({ message: "Education record deleted" });
    } catch (err) {
        console.error("Delete education error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// ---------- EXPERIENCE ----------
// GET /api/experience
router.get("/experience", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM experience ORDER BY created_at DESC"
        );
        res.json({ experience: result.rows });
    } catch (err) {
        console.error("Get experience error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// POST /api/experience
router.post("/experience", async (req, res) => {
    try {
        const { job_title, company, responsibilities } = req.body;
        if (!job_title || !company) {
            return res.status(400).json({ error: "Job title and company required" });
        }
        const result = await pool.query(
            `INSERT INTO experience (user_id, job_title, company, responsibilities)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [null, job_title, company, responsibilities || null]
        );
        res.status(201).json({ experience: result.rows[0] });
    } catch (err) {
        console.error("Add experience error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE /api/experience/:id
router.delete("/experience/:id", async (req, res) => {
    try {
        await pool.query("DELETE FROM experience WHERE id = $1", [req.params.id]);
        res.json({ message: "Experience record deleted" });
    } catch (err) {
        console.error("Delete experience error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// ---------- PROJECTS ----------
// GET /api/projects
router.get("/projects", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM projects ORDER BY created_at DESC"
        );
        res.json({ projects: result.rows });
    } catch (err) {
        console.error("Get projects error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// POST /api/projects
router.post("/projects", async (req, res) => {
    try {
        const { name, category, description, status } = req.body;
        if (!name) {
            return res.status(400).json({ error: "Project name required" });
        }
        const result = await pool.query(
            `INSERT INTO projects (user_id, name, category, description, status)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [null, name, category || null, description || null, status || "In development"]
        );
        res.status(201).json({ project: result.rows[0] });
    } catch (err) {
        console.error("Add project error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE /api/projects/:id
router.delete("/projects/:id", async (req, res) => {
    try {
        await pool.query("DELETE FROM projects WHERE id = $1", [req.params.id]);
        res.json({ message: "Project deleted" });
    } catch (err) {
        console.error("Delete project error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// ---------- DOCUMENTS ----------
// POST /api/documents/upload
router.post("/documents/upload", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        const result = await pool.query(
            `INSERT INTO documents (user_id, filename, original_name, file_path, file_size, mime_type)
             VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            [null, req.file.filename, req.file.originalname, req.file.path, req.file.size, req.file.mimetype]
        );
        res.status(201).json({ document: result.rows[0] });
    } catch (err) {
        console.error("Upload document error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// GET /api/documents
router.get("/documents", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM documents ORDER BY uploaded_at DESC"
        );
        res.json({ documents: result.rows });
    } catch (err) {
        console.error("Get documents error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// DELETE /api/documents/:id
router.delete("/documents/:id", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT file_path FROM documents WHERE id = $1",
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Document not found" });
        }

        // Try to delete physical file
        const filePath = result.rows[0].file_path;
        try {
            fs.unlinkSync(filePath);
        } catch (fsErr) {
            // File may not exist — ignore
        }

        await pool.query("DELETE FROM documents WHERE id = $1", [req.params.id]);
        res.json({ message: "Document deleted" });
    } catch (err) {
        console.error("Delete document error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
