const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createAccessCode,
  createToken,
  hashAccessCode,
  hashPassword,
  hashToken,
  isValidAccessCode,
  isValidEmail,
  isValidPassword,
  normalizeEmail,
  safeEqual,
  verifyPassword
} = require("../security");

test("access codes are unpredictable, formatted, and only verifiable by hash", () => {
  const first = createAccessCode();
  const second = createAccessCode();
  assert.match(first, /^MDA-[A-F0-9]{32}$/);
  assert.notEqual(first, second);
  assert.equal(isValidAccessCode(first.toLowerCase()), true);
  assert.equal(isValidAccessCode("MDA-INVALID"), false);
  assert.notEqual(hashAccessCode(first, "pepper-value"), first);
  assert.equal(hashAccessCode(first, "pepper-value"), hashAccessCode(first.toLowerCase(), "pepper-value"));
});

test("single-use token hashes do not expose the original token", () => {
  const token = createToken();
  assert.notEqual(hashToken(token), token);
  assert.notEqual(hashToken(token), hashToken(createToken()));
});

test("password hashing verifies only the matching password", async () => {
  const encoded = await hashPassword("correct horse battery staple");
  assert.match(encoded, /^scrypt\$32768\$8\$1\$/);
  assert.equal(await verifyPassword("correct horse battery staple", encoded), true);
  assert.equal(await verifyPassword("incorrect password", encoded), false);
});

test("email, password, and constant-time comparison inputs are validated", () => {
  assert.equal(normalizeEmail("  User@Example.com "), "user@example.com");
  assert.equal(isValidEmail("learner@example.com"), true);
  assert.equal(isValidEmail("not-an-email"), false);
  assert.equal(isValidPassword("long enough password"), true);
  assert.equal(isValidPassword("short"), false);
  assert.equal(safeEqual("same", "same"), true);
  assert.equal(safeEqual("same", "different"), false);
});
