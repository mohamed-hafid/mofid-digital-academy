const fs = require("node:fs");
const path = require("node:path");
const { Pool } = require("pg");
const config = require("./config");
const { createDatabasePoolOptions } = require("./db-config");

const pool = new Pool({
  ...createDatabasePoolOptions(
    config.databaseUrl,
    fs.readFileSync(path.join(__dirname, "..", "certs", "prod-ca-2021.crt"), "utf8")
  ),
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000
});

pool.on("error", error => {
  console.error("Unexpected PostgreSQL pool error.", error.message);
});

module.exports = pool;
