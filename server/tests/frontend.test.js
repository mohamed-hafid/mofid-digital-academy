const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

test("frontend exposes Arabic RTL and English/LTR navigation", () => {
  const index = fs.readFileSync(path.join(__dirname, "..", "..", "index.html"), "utf8");
  const app = fs.readFileSync(path.join(__dirname, "..", "..", "app.js"), "utf8");

  assert.match(index, /<option value="ar">AR<\/option>/);
  assert.match(app, /copy\.ar\s*=/);
  assert.match(app, /dir:\s*rtl|dir = locale === "ar"/);
  assert.match(app, /htmlDir|document\.documentElement\.dir/);
  assert.match(app, /locale === "ar"/);
});
