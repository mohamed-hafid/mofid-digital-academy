const { normalizeEmail, isValidEmail } = require("../security");
const pool = require("../db");

async function promoteAdmin() {
  const email = normalizeEmail(process.argv[2]);
  if (!isValidEmail(email)) {
    throw new Error("Usage: npm run admin:promote -- verified-owner@example.com");
  }
  const result = await pool.query(
    `UPDATE users
        SET role = 'admin'
      WHERE lower(email) = $1 AND email_verified_at IS NOT NULL AND disabled_at IS NULL
      RETURNING email`,
    [email]
  );
  if (!result.rows[0]) {
    throw new Error("No verified, active account was found for that email. Register and verify it first.");
  }
  console.log(`Administrator access enabled for ${result.rows[0].email}.`);
}

promoteAdmin()
  .catch(error => {
    console.error("Administrator bootstrap failed.", error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
