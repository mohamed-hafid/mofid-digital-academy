function failure(status, code, message) {
  return { ok: false, error: { status, code, message } };
}

async function redeemAccessCode(pool, userId, codeHash, recordActivity) {
  const client = await pool.connect();
  let transactionOpen = false;

  try {
    await client.query("BEGIN");
    transactionOpen = true;
    await client.query("SELECT id FROM users WHERE id = $1 FOR UPDATE", [userId]);

    const membership = await client.query(
      "SELECT active FROM memberships WHERE user_id = $1 FOR UPDATE",
      [userId]
    );
    if (membership.rows[0] && membership.rows[0].active) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return failure(409, "ACCESS_ALREADY_ACTIVE", "This account already has active learning-path access.");
    }

    const result = await client.query(
      "SELECT id, status FROM access_codes WHERE code_hash = $1 FOR UPDATE",
      [codeHash]
    );
    const accessCode = result.rows[0];
    if (!accessCode) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return failure(400, "CODE_INVALID", "This access code is not valid.");
    }
    if (accessCode.status === "activated") {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return failure(409, "CODE_ALREADY_USED", "This access code has already been activated.");
    }
    if (accessCode.status === "revoked") {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return failure(409, "CODE_REVOKED", "This access code has been cancelled.");
    }

    const activation = await client.query(
      `UPDATE access_codes
          SET status = 'activated', activated_by = $1, activated_at = now()
        WHERE id = $2 AND status = 'new'
        RETURNING id`,
      [userId, accessCode.id]
    );
    if (activation.rowCount !== 1) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      return failure(409, "CODE_ALREADY_USED", "This access code has already been activated.");
    }

    await client.query(
      `INSERT INTO memberships (user_id, active, source, code_id, granted_by, granted_at, updated_at, revoked_at)
       VALUES ($1, true, 'code', $2, NULL, now(), now(), NULL)
       ON CONFLICT (user_id) DO UPDATE SET
         active = true, source = 'code', code_id = EXCLUDED.code_id,
         granted_by = NULL, granted_at = now(), updated_at = now(), revoked_at = NULL`,
      [userId, accessCode.id]
    );
    await recordActivity(client, userId, "access_granted");
    await client.query("UPDATE users SET last_activity_at = now() WHERE id = $1", [userId]);
    await client.query("COMMIT");
    transactionOpen = false;
    return { ok: true };
  } catch (error) {
    if (transactionOpen) {
      await client.query("ROLLBACK");
      transactionOpen = false;
    }
    if (error.code === "23505" || error.code === "23514") {
      return failure(409, "CODE_ALREADY_USED", "This access code cannot be assigned to this account.");
    }
    throw error;
  } finally {
    client.release();
  }
}

module.exports = { redeemAccessCode };
