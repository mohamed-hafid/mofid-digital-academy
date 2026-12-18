const pool = require("./db");
const { safeEqual } = require("./security");

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function requireCsrf(req, res, next) {
  const supplied = req.get("X-CSRF-Token");
  if (!req.session.csrfToken || !supplied || !safeEqual(req.session.csrfToken, supplied)) {
    return res.status(403).json({ error: { code: "CSRF_INVALID", message: "Refresh the page and try again." } });
  }
  next();
}

const requireUser = asyncHandler(async (req, res, next) => {
  const userId = req.session.userId;
  if (!userId) {
    return res.status(401).json({ error: { code: "AUTH_REQUIRED", message: "Sign in to continue." } });
  }
  const result = await pool.query(
    `SELECT id, email, role, email_verified_at, last_activity_at,
            last_lesson_number AS "lastLessonNumber"
       FROM users
      WHERE id = $1 AND disabled_at IS NULL`,
    [userId]
  );
  const user = result.rows[0];
  if (!user) {
    req.session.destroy(error => {
      if (error) console.error("Unable to destroy an invalid learner session.", error.message);
    });
    return res.status(401).json({ error: { code: "AUTH_REQUIRED", message: "Sign in to continue." } });
  }
  if (!user.email_verified_at) {
    return res.status(403).json({ error: { code: "EMAIL_UNVERIFIED", message: "Verify your email before continuing." } });
  }
  req.user = user;
  next();
});

const requireAdmin = asyncHandler(async (req, res, next) => {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: { code: "ADMIN_REQUIRED", message: "Administrator access is required." } });
  }
  next();
});

async function hasActiveMembership(client, userId) {
  const result = await client.query(
    `SELECT (u.role = 'admin' OR COALESCE(m.active, false)) AS active
       FROM users u
       LEFT JOIN memberships m ON m.user_id = u.id
      WHERE u.id = $1`,
    [userId]
  );
  return Boolean(result.rows[0] && result.rows[0].active);
}

module.exports = { asyncHandler, hasActiveMembership, requireAdmin, requireCsrf, requireUser };
