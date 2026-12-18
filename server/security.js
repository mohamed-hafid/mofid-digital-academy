const {
  createHash,
  createHmac,
  randomBytes,
  scrypt: scryptCallback,
  timingSafeEqual
} = require("node:crypto");
const { promisify } = require("node:util");

const scrypt = promisify(scryptCallback);
const SCRYPT_N = 32768;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const PASSWORD_KEY_LENGTH = 64;

function createToken(byteLength = 32) {
  return randomBytes(byteLength).toString("base64url");
}

function hashToken(token) {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
  return typeof password === "string" && [...password].length >= 12 && [...password].length <= 128;
}

async function hashPassword(password) {
  const salt = randomBytes(16);
  const key = await scrypt(password, salt, PASSWORD_KEY_LENGTH, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: 128 * 1024 * 1024
  });
  return `scrypt$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt.toString("hex")}$${key.toString("hex")}`;
}

async function verifyPassword(password, encoded) {
  const parts = String(encoded || "").split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, nText, rText, pText, saltHex, keyHex] = parts;
  const n = Number(nText);
  const r = Number(rText);
  const p = Number(pText);
  if (n !== SCRYPT_N || r !== SCRYPT_R || p !== SCRYPT_P || !/^[a-f0-9]{32}$/i.test(saltHex) || !/^[a-f0-9]{128}$/i.test(keyHex)) {
    return false;
  }
  const expected = Buffer.from(keyHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length, {
    N: n,
    r,
    p,
    maxmem: 128 * 1024 * 1024
  });
  return timingSafeEqual(expected, actual);
}

function normalizeAccessCode(code) {
  return String(code || "").trim().toUpperCase();
}

function isValidAccessCode(code) {
  return /^MDA-[A-F0-9]{32}$/.test(normalizeAccessCode(code));
}

function createAccessCode() {
  return `MDA-${randomBytes(16).toString("hex").toUpperCase()}`;
}

function hashAccessCode(code, pepper) {
  return createHmac("sha256", pepper).update(normalizeAccessCode(code), "utf8").digest("hex");
}

function safeEqual(left, right) {
  const a = Buffer.from(String(left || ""), "utf8");
  const b = Buffer.from(String(right || ""), "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

module.exports = {
  createAccessCode,
  createToken,
  hashAccessCode,
  hashPassword,
  hashToken,
  isValidAccessCode,
  isValidEmail,
  isValidPassword,
  normalizeAccessCode,
  normalizeEmail,
  safeEqual,
  verifyPassword
};
