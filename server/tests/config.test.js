const assert = require("node:assert/strict");
const test = require("node:test");

const variableNames = [
  "NODE_ENV",
  "PUBLIC_APP_URL",
  "RENDER_EXTERNAL_URL",
  "DATABASE_URL",
  "SESSION_SECRET",
  "ACCESS_CODE_PEPPER",
  "SMTP_HOST",
  "SMTP_USER",
  "SMTP_PASS",
  "SMTP_FROM"
];
const previousValues = new Map(variableNames.map(name => [name, process.env[name]]));

process.env.NODE_ENV = "production";
process.env.PUBLIC_APP_URL = "";
process.env.RENDER_EXTERNAL_URL = "https://academy.onrender.com/";
process.env.DATABASE_URL = "postgres://test-user:test-password@db.example.test:5432/academy";
process.env.SESSION_SECRET = "test-session-secret-with-more-than-32-characters";
process.env.ACCESS_CODE_PEPPER = "test-access-code-pepper-with-more-than-32-characters";
process.env.SMTP_HOST = "smtp.example.test";
process.env.SMTP_USER = "test-user";
process.env.SMTP_PASS = "test-password";
process.env.SMTP_FROM = "Academy <noreply@example.test>";

const config = require("../config");

for (const [name, value] of previousValues) {
  if (value === undefined) delete process.env[name];
  else process.env[name] = value;
}

test("Render's HTTPS service URL is used when PUBLIC_APP_URL is unset", () => {
  assert.equal(config.publicAppUrl, "https://academy.onrender.com");
});
