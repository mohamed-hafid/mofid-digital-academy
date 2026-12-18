const fs = require("node:fs/promises");
const path = require("node:path");
const pool = require("../db");

async function initializeDatabase() {
  const schema = await fs.readFile(path.join(__dirname, "..", "schema.sql"), "utf8");
  await pool.query(schema);
  console.log("MOFID academy database schema initialized.");
}

initializeDatabase()
  .catch(error => {
    console.error("Database initialization failed.", error);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
