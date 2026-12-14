// =====================================
// UPLOADS ROUTES (Static file serving + Gallery uploads)
// =====================================

const express = require("express");
const router = express.Router();
const path = require("path");
const fs = require("fs");
const multer = require("multer");

// Directories
const UPLOADS_DIR = path.join(__dirname, "../uploads");
const GALLERY_DIR = path.join(__dirname, "../public/assets/images/gallery");

// Ensure directories exist
if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}
if (!fs.existsSync(GALLERY_DIR)) {
    fs.mkdirSync(GALLERY_DIR, { recursive: true });
}

// Serve uploaded documents
router.use("/documents", express.static(UPLOADS_DIR));

// Serve gallery images statically
router.use("/gallery-images", express.static(GALLERY_DIR));

// Configure multer storage for gallery uploads
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, GALLERY_DIR);
    },
    filename: (_req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `gallery-${uniqueSuffix}${ext}`);
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max per file
    fileFilter: (_req, file, cb) => {
        const allowed = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error("Only image files (JPG, PNG, WEBP, GIF) are allowed"));
        }
    }
});

// List uploaded documents
router.get("/list", (_req, res) => {
    try {
        if (!fs.existsSync(UPLOADS_DIR)) {
            return res.json({ files: [] });
        }
        const files = fs.readdirSync(UPLOADS_DIR);
        res.json({ files });
    } catch (err) {
        console.error("List uploads error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

// POST /api/uploads/gallery — upload image(s) to gallery
router.post("/gallery", upload.array("photos", 20), (_req, res) => {
    try {
        if (!_req.files || _req.files.length === 0) {
            return res.status(400).json({ error: "No files uploaded" });
        }
        const uploaded = _req.files.map(f => ({
            filename: f.filename,
            originalName: f.originalname,
            url: `/api/uploads/gallery-images/${f.filename}`,
            size: f.size
        }));
        res.status(201).json({ message: "Photos uploaded successfully", files: uploaded });
    } catch (err) {
        console.error("Gallery upload error:", err.message);
        res.status(500).json({ error: "Server error" });
    }
});

// GET /api/uploads/gallery/list — list gallery images
router.get("/gallery/list", (_req, res) => {
    try {
        if (!fs.existsSync(GALLERY_DIR)) {
            return res.json({ files: [] });
        }
        const files = fs.readdirSync(GALLERY_DIR)
            .filter(f => {
                const ext = path.extname(f).toLowerCase();
                return [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext);
            })
            .sort()
            .reverse(); // newest first
        res.json({ files });
    } catch (err) {
        console.error("List gallery error:", err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
