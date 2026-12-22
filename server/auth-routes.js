const express = require("express");
const { randomUUID } = require("node:crypto");
const pool = require("./db");
const config = require("./config");
const { asyncHandler } = require("./middleware");
const {
  createToken,
  hashPassword,
  hashToken,
  isValidEmail,
  isValidPassword,
  normalizeEmail,
  verifyPassword
} = require("./security");
const { sendAccountEmail } = require("./mail");
const { getSmtpDiagnostic } = require("./smtp-config");

const router = express.Router();
const verifyWindowMs = 24 * 60 * 60 * 1000;
const resetWindowMs = 60 * 60 * 1000;

function localeValue(value) {
  return value === "fr" || value === "ar" ? value : "en";
}

function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

function ensureCsrfToken(req) {
  if (!req.session.csrfToken) req.session.csrfToken = createToken();
  return req.session.csrfToken;
}

async function setSingleUseToken(client, userId, purpose, durationMs) {
  const token = createToken();
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + durationMs);
  await client.query("DELETE FROM email_tokens WHERE user_id = $1 AND purpose = $2", [userId, purpose]);
  await client.query(
    "INSERT INTO email_tokens (token_hash, user_id, purpose, expires_at) VALUES ($1, $2, $3, $4)",
    [tokenHash, userId, purpose, expiresAt]
  );
  return token;
}

async function publicUser(userId) {
  const result = await pool.query(
    `SELECT u.id, u.email, u.role,
            (u.role = 'admin' OR EXISTS (
              SELECT 1 FROM memberships m WHERE m.user_id = u.id AND m.active
            )) AS "hasAccess"
       FROM users u
      WHERE u.id = $1 AND u.disabled_at IS NULL AND u.email_verified_at IS NOT NULL`,
    [userId]
  );
  return result.rows[0] || null;
}

router.get("/session", asyncHandler(async (req, res) => {
  const csrfToken = ensureCsrfToken(req);
  const user = req.session.userId ? await publicUser(req.session.userId) : null;
  if (req.session.userId && !user) delete req.session.userId;
  res.json({ user, csrfToken });
}));

router.post("/register", asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = req.body.password;
  if (!isValidEmail(email)) return sendError(res, 400, "EMAIL_INVALID", "Enter a valid email address.");
  if (!isValidPassword(password)) return sendError(res, 400, "PASSWORD_INVALID", "Use a password between 12 and 128 characters.");

  const locale = localeValue(req.body.locale);
  const passwordHash = await hashPassword(password);
  const client = await pool.connect();
  let token;
  let targetEmail = email;
  try {
    await client.query("BEGIN");
    const existing = await client.query("SELECT id, email_verified_at FROM users WHERE lower(email) = $1 FOR UPDATE", [email]);
    if (existing.rows[0]) {
      if (!existing.rows[0].email_verified_at) {
        token = await setSingleUseToken(client, existing.rows[0].id, "verify_email", verifyWindowMs);
      }
    } else {
      const userId = randomUUID();
      await client.query(
        "INSERT INTO users (id, email, password_hash) VALUES ($1, $2, $3)",
        [userId, email, passwordHash]
      );
      token = await setSingleUseToken(client, userId, "verify_email", verifyWindowMs);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    if (error.code === "23505") {
      return res.status(202).json({ message: "If the address can be registered, a verification email will be sent." });
    }
    throw error;
  } finally {
    client.release();
  }

  if (token) {
    try {
      await sendAccountEmail({ to: targetEmail, token, purpose: "verify_email", locale });
    } catch (error) {
      console.error("Verification email delivery failed.", getSmtpDiagnostic(error));
      return sendError(res, 503, "EMAIL_DELIVERY_FAILED", "The account was created, but the verification email could not be sent. Check SMTP configuration and request another verification email.");
    }
  }
  res.status(202).json({ message: "If the address can be registered, a verification email will be sent." });
}));

router.post("/resend-verification", asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  if (!isValidEmail(email)) return sendError(res, 400, "EMAIL_INVALID", "Enter a valid email address.");
  const result = await pool.query(
    "SELECT id, email FROM users WHERE lower(email) = $1 AND email_verified_at IS NULL AND disabled_at IS NULL",
    [email]
  );
  const user = result.rows[0];
  if (user) {
    const client = await pool.connect();
    let token;
    try {
      await client.query("BEGIN");
      token = await setSingleUseToken(client, user.id, "verify_email", verifyWindowMs);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    try {
      await sendAccountEmail({ to: user.email, token, purpose: "verify_email", locale: localeValue(req.body.locale) });
    } catch (error) {
      console.error("Verification email resend failed.", getSmtpDiagnostic(error));
    }
  }
  res.status(202).json({ message: "If the account needs verification, an email will be sent." });
}));

router.post("/verify-email", asyncHandler(async (req, res) => {
  const token = String(req.body.token || "");
  if (!token || token.length > 200) return sendError(res, 400, "TOKEN_INVALID", "This verification link is invalid or expired.");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `SELECT user_id FROM email_tokens
        WHERE token_hash = $1 AND purpose = 'verify_email' AND expires_at > now()
        FOR UPDATE`,
      [hashToken(token)]
    );
    if (!result.rows[0]) {
      await client.query("ROLLBACK");
      return sendError(res, 400, "TOKEN_INVALID", "This verification link is invalid or expired.");
    }
    await client.query("UPDATE users SET email_verified_at = now() WHERE id = $1", [result.rows[0].user_id]);
    await client.query("DELETE FROM email_tokens WHERE user_id = $1 AND purpose = 'verify_email'", [result.rows[0].user_id]);
    await client.query("COMMIT");
    res.json({ message: "Email verified. You can now sign in." });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.post("/login", asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  const password = req.body.password;
  if (!isValidEmail(email) || typeof password !== "string" || password.length > 256) {
    return sendError(res, 400, "CREDENTIALS_INVALID", "Enter a valid email and password.");
  }
  const result = await pool.query(
    `SELECT id, email, password_hash, role, email_verified_at
       FROM users
      WHERE lower(email) = $1 AND disabled_at IS NULL`,
    [email]
  );
  const user = result.rows[0];
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return sendError(res, 401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
  }
  if (!user.email_verified_at) {
    return sendError(res, 403, "EMAIL_UNVERIFIED", "Verify your email before signing in. You can request a new verification link.");
  }
  await new Promise((resolve, reject) => {
    req.session.regenerate(error => error ? reject(error) : resolve());
  });
  req.session.userId = user.id;
  req.session.csrfToken = createToken();
  await new Promise((resolve, reject) => {
    req.session.save(error => error ? reject(error) : resolve());
  });
  const sessionUser = await publicUser(user.id);
  res.json({ user: sessionUser, csrfToken: req.session.csrfToken });
}));

router.post("/logout", asyncHandler(async (req, res) => {
  await new Promise((resolve, reject) => {
    req.session.destroy(error => error ? reject(error) : resolve());
  });
  res.clearCookie("mofid.sid");
  res.json({ ok: true });
}));

router.post("/forgot-password", asyncHandler(async (req, res) => {
  const email = normalizeEmail(req.body.email);
  if (!isValidEmail(email)) return sendError(res, 400, "EMAIL_INVALID", "Enter a valid email address.");
  const result = await pool.query(
    "SELECT id, email FROM users WHERE lower(email) = $1 AND email_verified_at IS NOT NULL AND disabled_at IS NULL",
    [email]
  );
  const user = result.rows[0];
  if (user) {
    const client = await pool.connect();
    let token;
    try {
      await client.query("BEGIN");
      token = await setSingleUseToken(client, user.id, "reset_password", resetWindowMs);
      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
    try {
      await sendAccountEmail({ to: user.email, token, purpose: "reset_password", locale: localeValue(req.body.locale) });
    } catch (error) {
      console.error("Password-reset email delivery failed.", getSmtpDiagnostic(error));
    }
  }
  res.status(202).json({ message: "If a verified account exists for that address, a password-reset email will be sent." });
}));

router.post("/reset-password", asyncHandler(async (req, res) => {
  const token = String(req.body.token || "");
  const password = req.body.password;
  if (!token || token.length > 200) return sendError(res, 400, "TOKEN_INVALID", "This password-reset link is invalid or expired.");
  if (!isValidPassword(password)) return sendError(res, 400, "PASSWORD_INVALID", "Use a password between 12 and 128 characters.");
  const passwordHash = await hashPassword(password);
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `SELECT user_id FROM email_tokens
        WHERE token_hash = $1 AND purpose = 'reset_password' AND expires_at > now()
        FOR UPDATE`,
      [hashToken(token)]
    );
    if (!result.rows[0]) {
      await client.query("ROLLBACK");
      return sendError(res, 400, "TOKEN_INVALID", "This password-reset link is invalid or expired.");
    }
    const userId = result.rows[0].user_id;
    await client.query("UPDATE users SET password_hash = $1 WHERE id = $2", [passwordHash, userId]);
    await client.query("DELETE FROM email_tokens WHERE user_id = $1", [userId]);
    await client.query("DELETE FROM http_sessions WHERE sess->>'userId' = $1", [userId]);
    await client.query("COMMIT");
    res.json({ message: "Password updated. Sign in with your new password." });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

module.exports = router;
