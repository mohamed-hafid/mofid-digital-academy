const assert = require("node:assert/strict");
const test = require("node:test");
const { createDatabasePoolOptions } = require("../db-config");

test("database pool options use the URL hostname, port, and TLS hostname", () => {
  const options = createDatabasePoolOptions(
    "postgresql://academy-user:encoded%40password@pooler.example.test:6543/academy",
    "test CA certificate"
  );

  assert.equal(options.host, "pooler.example.test");
  assert.equal(options.port, 6543);
  assert.equal(options.database, "academy");
  assert.equal(options.user, "academy-user");
  assert.equal(options.password, "encoded@password");
  assert.deepEqual(options.ssl, {
    ca: "test CA certificate",
    rejectUnauthorized: true,
    servername: "pooler.example.test"
  });
});

test("database pool options default to PostgreSQL's standard port", () => {
  const options = createDatabasePoolOptions(
    "postgres://academy-user:password@pooler.example.test/academy",
    "test CA certificate"
  );

  assert.equal(options.port, 5432);
});

test("database pool options reject non-PostgreSQL URLs", () => {
  assert.throws(
    () => createDatabasePoolOptions("https://db.example.test/academy", "test CA certificate"),
    /DATABASE_URL must use the postgres or postgresql protocol/
  );
});
