const express = require("express");
const { randomUUID } = require("node:crypto");
const pool = require("./db");
const config = require("./config");
const { asyncHandler, requireAdmin, requireUser } = require("./middleware");
const { createAccessCode, hashAccessCode } = require("./security");

const router = express.Router();
router.use(requireUser, requireAdmin);

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ""));
}

function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

router.post("/codes", asyncHandler(async (req, res) => {
  const count = Number(req.body.count);
  if (!Number.isInteger(count) || count < 1 || count > 25) {
    return sendError(res, 400, "CODE_COUNT_INVALID", "Create between 1 and 25 access codes at a time.");
  }
  const generated = Array.from({ length: count }, () => ({
    id: randomUUID(),
    code: createAccessCode()
  }));
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const item of generated) {
      await client.query(
        `INSERT INTO access_codes (id, code_hash, code_prefix, created_by)
         VALUES ($1, $2, $3, $4)`,
        [item.id, hashAccessCode(item.code, config.accessCodePepper), `${item.code.slice(0, 8)}…`, req.user.id]
      );
    }
    await client.query(
      `INSERT INTO admin_audit_log (admin_id, action, details)
       VALUES ($1, 'codes_created', $2::jsonb)`,
      [req.user.id, JSON.stringify({ count })]
    );
    await client.query("COMMIT");
    res.status(201).json({
      codes: generated.map(item => item.code),
      message: "Copy these codes now. Full codes are not stored and cannot be shown again."
    });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.get("/codes", asyncHandler(async (req, res) => {
  const result = await pool.query(
    `SELECT c.id, c.code_prefix AS "codePrefix", c.status,
            c.created_at AS "createdAt", c.activated_at AS "activatedAt",
            c.revoked_at AS "revokedAt", u.email AS "activatedEmail"
       FROM access_codes c
       LEFT JOIN users u ON u.id = c.activated_by
      ORDER BY c.created_at DESC
      LIMIT 200`
  );
  res.json({ codes: result.rows });
}));

router.post("/codes/:id/revoke", asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) return sendError(res, 400, "CODE_INVALID", "Select a valid access code.");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      `UPDATE access_codes
          SET status = 'revoked', revoked_at = now()
        WHERE id = $1 AND status = 'new'
        RETURNING id`,
      [req.params.id]
    );
    if (!result.rowCount) {
      const current = await client.query("SELECT status FROM access_codes WHERE id = $1", [req.params.id]);
      await client.query("ROLLBACK");
      if (!current.rows[0]) return sendError(res, 404, "CODE_NOT_FOUND", "Access code not found.");
      return sendError(res, 409, "CODE_NOT_REVOCABLE", "Only a new, unused access code can be cancelled.");
    }
    await client.query(
      `INSERT INTO admin_audit_log (admin_id, action, code_id)
       VALUES ($1, 'code_revoked', $2)`,
      [req.user.id, req.params.id]
    );
    await client.query("COMMIT");
    res.json({ id: req.params.id, status: "revoked" });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.get("/learners", asyncHandler(async (req, res) => {
  const query = String(req.query.q || "").trim().slice(0, 254);
  const pattern = query ? `%${query.replace(/[\\%_]/g, character => `\\${character}`)}%` : "%";
  const result = await pool.query(
    `SELECT u.id, u.email, u.email_verified_at AS "emailVerifiedAt",
            u.created_at AS "createdAt", u.last_activity_at AS "lastActivityAt",
            u.last_lesson_number AS "lastLessonNumber",
            COALESCE(m.active, false) AS "hasAccess",
            COALESCE(p.completed_count, 0)::int AS "completedLessons"
       FROM users u
       LEFT JOIN memberships m ON m.user_id = u.id
       LEFT JOIN (
         SELECT user_id, count(*) FILTER (WHERE completed_at IS NOT NULL) AS completed_count
           FROM lesson_progress
          GROUP BY user_id
       ) p ON p.user_id = u.id
      WHERE u.role = 'learner' AND u.email ILIKE $1
      ORDER BY u.created_at DESC
      LIMIT 50`,
    [pattern]
  );
  res.json({ learners: result.rows });
}));

router.get("/learners/:id", asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) return sendError(res, 400, "LEARNER_INVALID", "Select a valid learner.");
  const userResult = await pool.query(
    `SELECT u.id, u.email, u.email_verified_at AS "emailVerifiedAt",
            u.created_at AS "createdAt", u.last_activity_at AS "lastActivityAt",
            u.last_lesson_number AS "lastLessonNumber",
            COALESCE(m.active, false) AS "hasAccess", m.source AS "accessSource",
            m.granted_at AS "accessGrantedAt", m.revoked_at AS "accessRevokedAt"
       FROM users u
       LEFT JOIN memberships m ON m.user_id = u.id
      WHERE u.id = $1 AND u.role = 'learner'`,
    [req.params.id]
  );
  if (!userResult.rows[0]) return sendError(res, 404, "LEARNER_NOT_FOUND", "Learner not found.");
  const [progressResult, activityResult] = await Promise.all([
    pool.query(
      `SELECT lesson_number AS "lessonNumber", started_at AS "startedAt", completed_at AS "completedAt"
         FROM lesson_progress WHERE user_id = $1 ORDER BY lesson_number`,
      [req.params.id]
    ),
    pool.query(
      `SELECT event_type AS type, lesson_number AS "lessonNumber", path_id AS "pathId", created_at AS "createdAt"
         FROM learning_activity WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20`,
      [req.params.id]
    )
  ]);
  res.json({
    learner: userResult.rows[0],
    progress: progressResult.rows,
    activity: activityResult.rows
  });
}));

router.patch("/learners/:id/access", asyncHandler(async (req, res) => {
  if (!isUuid(req.params.id)) return sendError(res, 400, "LEARNER_INVALID", "Select a valid learner.");
  if (typeof req.body.active !== "boolean") {
    return sendError(res, 400, "ACCESS_STATE_INVALID", "Choose whether access should be active.");
  }
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const learner = await client.query(
      "SELECT id FROM users WHERE id = $1 AND role = 'learner' FOR UPDATE",
      [req.params.id]
    );
    if (!learner.rows[0]) {
      await client.query("ROLLBACK");
      return sendError(res, 404, "LEARNER_NOT_FOUND", "Learner not found.");
    }
    const membership = await client.query(
      "SELECT active FROM memberships WHERE user_id = $1 FOR UPDATE",
      [req.params.id]
    );
    const currentlyActive = Boolean(membership.rows[0] && membership.rows[0].active);
    if (currentlyActive !== req.body.active) {
      if (req.body.active) {
        await client.query(
          `INSERT INTO memberships (user_id, active, source, granted_by, granted_at, updated_at)
           VALUES ($1, true, 'admin', $2, now(), now())
           ON CONFLICT (user_id) DO UPDATE SET
             active = true, source = 'admin', code_id = NULL, granted_by = $2,
             granted_at = now(), updated_at = now(), revoked_at = NULL`,
          [req.params.id, req.user.id]
        );
        await client.query(
          `INSERT INTO learning_activity (user_id, event_type) VALUES ($1, 'access_granted')`,
          [req.params.id]
        );
      } else {
        await client.query(
          `UPDATE memberships
              SET active = false, updated_at = now(), revoked_at = now()
            WHERE user_id = $1`,
          [req.params.id]
        );
        await client.query(
          `INSERT INTO learning_activity (user_id, event_type) VALUES ($1, 'access_revoked')`,
          [req.params.id]
        );
      }
      await client.query(
        `INSERT INTO admin_audit_log (admin_id, action, target_user_id, details)
         VALUES ($1, $2, $3, $4::jsonb)`,
        [req.user.id, req.body.active ? "learner_access_granted" : "learner_access_revoked", req.params.id, JSON.stringify({ active: req.body.active })]
      );
      await client.query("UPDATE users SET last_activity_at = now() WHERE id = $1", [req.params.id]);
    }
    await client.query("COMMIT");
    res.json({ learnerId: req.params.id, hasAccess: req.body.active });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

module.exports = router;
