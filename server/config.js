const path = require("node:path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

function required(name, minimumLength = 1) {
  const value = process.env[name];
  if (!value || value.length < minimumLength) {
    throw new Error(`${name} must be configured with at least ${minimumLength} characters.`);
  }
  return value;
}

function booleanValue(name, fallback) {
  const value = process.env[name];
  if (value === undefined || value === "") return fallback;
  return value.toLowerCase() === "true";
}

const isProduction = process.env.NODE_ENV === "production";
const suppliedPublicAppUrl = (process.env.PUBLIC_APP_URL || process.env.RENDER_EXTERNAL_URL || "").replace(/\/+$/, "");
if (!suppliedPublicAppUrl) {
  throw new Error("PUBLIC_APP_URL or RENDER_EXTERNAL_URL must be configured.");
}
let publicUrl;
try {
  publicUrl = new URL(suppliedPublicAppUrl);
} catch (error) {
  throw new Error("PUBLIC_APP_URL must be an absolute HTTP(S) URL.");
}
if (!["http:", "https:"].includes(publicUrl.protocol) || publicUrl.username || publicUrl.password || publicUrl.pathname !== "/") {
  throw new Error("PUBLIC_APP_URL must be a site origin without credentials or a path.");
}
if (isProduction && publicUrl.protocol !== "https:") {
  throw new Error("PUBLIC_APP_URL must use HTTPS in production.");
}
const sessionSecret = required("SESSION_SECRET", 32);
const accessCodePepper = required("ACCESS_CODE_PEPPER", 32);
if (sessionSecret === accessCodePepper) {
  throw new Error("SESSION_SECRET and ACCESS_CODE_PEPPER must be different values.");
}

const config = {
  environment: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 3000),
  publicAppUrl: publicUrl.origin,
  databaseUrl: required("DATABASE_URL"),
  sessionSecret,
  accessCodePepper,
  cookieSecure: isProduction || booleanValue("COOKIE_SECURE", false),
  smtpHost: process.env.SMTP_HOST || "",
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpSecure: booleanValue("SMTP_SECURE", false),
  smtpUser: process.env.SMTP_USER || "",
  smtpPass: process.env.SMTP_PASS || "",
  smtpFrom: process.env.SMTP_FROM || ""
};

if (isProduction && (!config.smtpHost || !config.smtpUser || !config.smtpPass || !config.smtpFrom)) {
  throw new Error("SMTP_HOST, SMTP_USER, SMTP_PASS, and SMTP_FROM are required in production.");
}
if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
  throw new Error("PORT must be a valid TCP port.");
}
if (!Number.isInteger(config.smtpPort) || config.smtpPort < 1 || config.smtpPort > 65535) {
  throw new Error("SMTP_PORT must be a valid TCP port.");
}

module.exports = config;
