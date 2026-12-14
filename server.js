// =====================================
// SERVER.JS — Portfolio Backend
// =====================================

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const session = require("express-session");
const pgSession = require("connect-pg-simple")(session);
const { Pool } = require("pg");
const path = require("path");

const authRoutes = require("./routes/auth");
const portfolioRoutes = require("./routes/portfolio");
const messageRoutes = require("./routes/messages");
const uploadRoutes = require("./routes/uploads");
const { authenticateToken } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Database pool ----------
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});


// ---------- Security middleware ----------
app.use(helmet());
app.use(
    cors({
        origin: process.env.PUBLIC_ORIGIN || "http://localhost:3000",
        credentials: true,
    })
);

// ---------- Rate limiting ----------
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { error: "Too many requests, please try again later." },
});
app.use("/api/", apiLimiter);

// ---------- Body parsing ----------
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ---------- Session ----------
const sessionConfig = {
    secret: process.env.SESSION_SECRET || "dev-secret-change-me",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
    },
};

if (process.env.DATABASE_URL) {
    sessionConfig.store = new pgSession({
        pool: pool,
        tableName: "sessions",
        createTableIfMissing: true,
    });
}

app.use(session(sessionConfig));

// ---------- Health check ----------
app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ---------- API Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/profile", portfolioRoutes);
app.use("/api/education", portfolioRoutes);
app.use("/api/experience", portfolioRoutes);
app.use("/api/projects", portfolioRoutes);
app.use("/api/documents", portfolioRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/uploads", uploadRoutes);

// ---------- Protected example route ----------
app.get("/api/protected", authenticateToken, (req, res) => {
    res.json({ message: "Protected route accessed", user: req.user });
});

// ---------- Serve frontend static files ----------
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

// Catch-all: serve index.html for client-side routing (SPA fallback)
app.get("*", (_req, res) => {
    res.sendFile(path.join(publicDir, "index.html"));
});

// ---------- Start server (local dev only) ----------
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
        console.log(`Frontend served from: ${publicDir}`);
        console.log(`Database connected via DATABASE_URL`);
        console.log(`Public origin: ${process.env.PUBLIC_ORIGIN || "http://localhost:3000"}`);
    });
}

module.exports = app;
