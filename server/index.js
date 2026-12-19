const config = require("./config");
const pool = require("./db");
const app = require("./app");

async function start() {
  await pool.query("SELECT 1");
  const server = app.listen(config.port, "0.0.0.0", () => {
    console.log(`MOFID Digital Academy listening on port ${config.port}.`);
  });
  const shutdown = signal => {
    console.log(`${signal} received; closing the academy server.`);
    server.close(async error => {
      if (error) {
        console.error("Server shutdown failed.", error);
        process.exitCode = 1;
      }
      await pool.end();
    });
  };
  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

start().catch(async error => {
  console.error("Academy server startup failed.", error);
  await pool.end();
  process.exitCode = 1;
});
