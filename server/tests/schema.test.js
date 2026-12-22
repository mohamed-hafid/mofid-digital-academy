const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

test("schema creates persistent session storage and account tables", () => {
  const schema = fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8");

  assert.match(schema, /CREATE TABLE IF NOT EXISTS http_sessions/i);
  assert.match(schema, /sid varchar NOT NULL/i);
  assert.match(schema, /sess json NOT NULL/i);
  assert.match(schema, /expire timestamp\(6\) NOT NULL/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS users/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS lesson_progress/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS access_codes/i);
  assert.match(schema, /CREATE TABLE IF NOT EXISTS memberships/i);
});
