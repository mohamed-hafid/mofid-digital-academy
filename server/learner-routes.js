const express = require("express");
const pool = require("./db");
const config = require("./config");
const { asyncHandler, hasActiveMembership, requireUser } = require("./middleware");
const { hashAccessCode, isValidAccessCode } = require("./security");
const { redeemAccessCode } = require("./access-code-redemption");

const router = express.Router();
router.use(requireUser);

function validInteger(value, minimum, maximum) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= minimum && parsed <= maximum ? parsed : null;
}

function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}

async function activity(client, userId, eventType, values = {}) {
  await client.query(
    `INSERT INTO learning_activity (user_id, event_type, lesson_number, path_id)
     VALUES ($1, $2, $3, $4)`,
    [userId, eventType, values.lessonNumber || null, values.pathId === undefined ? null : values.pathId]
  );
}

router.get("/state", asyncHandler(async (req, res) => {
  const [progressResult, savedResult, activityResult, access] = await Promise.all([
    pool.query(
      `SELECT lesson_number AS "lessonNumber", started_at AS "startedAt", completed_at AS "completedAt"
         FROM lesson_progress
        WHERE user_id = $1
        ORDER BY lesson_number`,
      [req.user.id]
    ),
    pool.query("SELECT path_id AS id FROM saved_paths WHERE user_id = $1 ORDER BY path_id", [req.user.id]),
    pool.query(
      `SELECT event_type AS type, lesson_number AS "lessonNumber", path_id AS "pathId", created_at AS "createdAt"
         FROM learning_activity
        WHERE user_id = $1
        ORDER BY created_at DESC
        LIMIT 8`,
      [req.user.id]
    ),
    hasActiveMembership(pool, req.user.id)
  ]);
  const progress = progressResult.rows;
  const completedLessons = progress.filter(row => row.completedAt).map(row => row.lessonNumber);
  res.json({
    user: {
      id: req.user.id,
      email: req.user.email,
      role: req.user.role,
      hasAccess: access,
      lastActivityAt: req.user.last_activity_at,
      lastLessonNumber: req.user.lastLessonNumber
    },
    completedLessons,
    startedLessons: progress.filter(row => row.startedAt).map(row => row.lessonNumber),
    savedPaths: savedResult.rows.map(row => row.id),
    activity: activityResult.rows
  });
}));

router.put("/progress/:lessonNumber", asyncHandler(async (req, res) => {
  const lessonNumber = validInteger(req.params.lessonNumber, 1, 8);
  if (!lessonNumber) return sendError(res, 400, "LESSON_INVALID", "Select a valid lesson.");
  if (typeof req.body.completed !== "boolean") {
    return sendError(res, 400, "PROGRESS_INVALID", "The completion state must be true or false.");
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT id FROM users WHERE id = $1 FOR UPDATE", [req.user.id]);
    if (lessonNumber > 2 && !(await hasActiveMembership(client, req.user.id))) {
      await client.query("ROLLBACK");
      return sendError(res, 403, "LESSON_LOCKED", "An active learning-path entitlement is required for this lesson.");
    }
    const previous = await client.query(
      "SELECT started_at, completed_at FROM lesson_progress WHERE user_id = $1 AND lesson_number = $2 FOR UPDATE",
      [req.user.id, lessonNumber]
    );
    const row = previous.rows[0];
    const shouldRecordStart = !row || !row.started_at;
    const shouldRecordCompletion = req.body.completed && (!row || !row.completed_at);
    await client.query(
      `INSERT INTO lesson_progress (user_id, lesson_number, started_at, completed_at)
       VALUES ($1, $2, now(), CASE WHEN $3 THEN now() ELSE NULL END)
       ON CONFLICT (user_id, lesson_number) DO UPDATE SET
         started_at = COALESCE(lesson_progress.started_at, now()),
         completed_at = CASE
           WHEN $3 THEN COALESCE(lesson_progress.completed_at, now())
           ELSE lesson_progress.completed_at
         END`,
      [req.user.id, lessonNumber, req.body.completed]
    );
    if (shouldRecordStart) await activity(client, req.user.id, "lesson_started", { lessonNumber });
    if (shouldRecordCompletion) await activity(client, req.user.id, "lesson_completed", { lessonNumber });
    await client.query("UPDATE users SET last_activity_at = now(), last_lesson_number = $2 WHERE id = $1", [req.user.id, lessonNumber]);
    await client.query("COMMIT");
    res.json({ lessonNumber, started: true, completed: Boolean(req.body.completed) || Boolean(row && row.completed_at) });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.post("/saved-paths/:pathId", asyncHandler(async (req, res) => {
  const pathId = validInteger(req.params.pathId, 0, 4);
  if (pathId === null) return sendError(res, 400, "PATH_INVALID", "Select a valid learning path.");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      "INSERT INTO saved_paths (user_id, path_id) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING path_id",
      [req.user.id, pathId]
    );
    if (result.rowCount) {
      await activity(client, req.user.id, "path_saved", { pathId });
      await client.query("UPDATE users SET last_activity_at = now() WHERE id = $1", [req.user.id]);
    }
    await client.query("COMMIT");
    res.status(200).json({ pathId, saved: true });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.delete("/saved-paths/:pathId", asyncHandler(async (req, res) => {
  const pathId = validInteger(req.params.pathId, 0, 4);
  if (pathId === null) return sendError(res, 400, "PATH_INVALID", "Select a valid learning path.");
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query(
      "DELETE FROM saved_paths WHERE user_id = $1 AND path_id = $2 RETURNING path_id",
      [req.user.id, pathId]
    );
    if (result.rowCount) {
      await activity(client, req.user.id, "path_removed", { pathId });
      await client.query("UPDATE users SET last_activity_at = now() WHERE id = $1", [req.user.id]);
    }
    await client.query("COMMIT");
    res.json({ pathId, saved: false });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}));

router.post("/codes/redeem", asyncHandler(async (req, res) => {
  const code = String(req.body.code || "");
  if (!isValidAccessCode(code)) {
    return sendError(res, 400, "CODE_INVALID", "This access code is not valid.");
  }
  const result = await redeemAccessCode(
    pool,
    req.user.id,
    hashAccessCode(code, config.accessCodePepper),
    activity
  );
  if (!result.ok) {
    return sendError(res, result.error.status, result.error.code, result.error.message);
  }
  res.json({ hasAccess: true, message: "Learning-path access is now active for this account." });
}));

module.exports = router;
