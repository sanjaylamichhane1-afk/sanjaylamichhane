const { Pool } = require("pg");
const fs = require("fs");
const path = require("path");

require("dotenv").config();

async function initDatabase() {
    const adminPool = new Pool({
        connectionString:
            process.env.DATABASE_URL?.replace(/\/[^\/]+$/, "/postgres") ||
            "postgresql://postgres:postgres@localhost:5432/postgres",
    });

    const dbName = process.env.DATABASE_URL?.split("/").pop() || "personal_portfolio";

    try {
        // Create database if not exists
        const result = await adminPool.query(
            "SELECT 1 FROM pg_database WHERE datname = $1",
            [dbName]
        );
        if (result.rows.length === 0) {
            await adminPool.query(`CREATE DATABASE "${dbName}"`);
            console.log(`Database "${dbName}" created`);
        } else {
            console.log(`Database "${dbName}" already exists`);
        }
    } catch (err) {
        console.error("Error creating database:", err.message);
    } finally {
        await adminPool.end();
    }

    // Now connect to the target database and run schema
    const pool = new Pool({
        connectionString: process.env.DATABASE_URL,
    });

    try {
        const schemaPath = path.join(__dirname, "schema.sql");
        const schema = fs.readFileSync(schemaPath, "utf8");
        await pool.query(schema);
        console.log("Schema applied successfully");
    } catch (err) {
        console.error("Error applying schema:", err.message);
    } finally {
        await pool.end();
    }
}

initDatabase();
