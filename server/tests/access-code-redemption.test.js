const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { redeemAccessCode } = require("../access-code-redemption");

function createMemoryPool() {
  const code = {
    id: "code-id",
    hash: "test-code-hash",
    status: "new",
    activatedBy: null
  };
  const state = {
    users: new Set(["learner-one", "learner-two"]),
    code,
    memberships: new Map()
  };
  let transactionQueue = Promise.resolve();

  async function acquireTransactionLock() {
    let unlock;
    const hold = new Promise(resolve => {
      unlock = resolve;
    });
    const previous = transactionQueue;
    transactionQueue = previous.then(() => hold);
    await previous;
    return unlock;
  }

  return {
    state,
    async connect() {
      let unlockTransaction;
      return {
        async query(sql, values = []) {
          const query = sql.replace(/\s+/g, " ").trim().toLowerCase();
          if (query === "begin") {
            unlockTransaction = await acquireTransactionLock();
            return { rows: [], rowCount: null };
          }
          if (query === "commit" || query === "rollback") {
            if (unlockTransaction) {
              unlockTransaction();
              unlockTransaction = null;
            }
            return { rows: [], rowCount: null };
          }
          if (query.startsWith("select id from users")) {
            const userId = values[0];
            return { rows: state.users.has(userId) ? [{ id: userId }] : [], rowCount: 1 };
          }
          if (query.startsWith("select active from memberships")) {
            const membership = state.memberships.get(values[0]);
            return { rows: membership ? [{ active: membership.active }] : [], rowCount: membership ? 1 : 0 };
          }
          if (query.startsWith("select id, status from access_codes")) {
            return values[0] === code.hash
              ? { rows: [{ id: code.id, status: code.status }], rowCount: 1 }
              : { rows: [], rowCount: 0 };
          }
          if (query.startsWith("update access_codes")) {
            const [userId, codeId] = values;
            if (codeId !== code.id || code.status !== "new") return { rows: [], rowCount: 0 };
            code.status = "activated";
            code.activatedBy = userId;
            return { rows: [{ id: code.id }], rowCount: 1 };
          }
          if (query.startsWith("insert into memberships")) {
            const [userId, codeId] = values;
            const otherOwner = [...state.memberships.entries()].find(
              ([owner, membership]) => owner !== userId && membership.codeId === codeId
            );
            if (otherOwner) {
              const error = new Error("Unique code membership constraint.");
              error.code = "23505";
              throw error;
            }
            state.memberships.set(userId, { active: true, codeId });
            return { rows: [], rowCount: 1 };
          }
          if (query.startsWith("insert into learning_activity")) return { rows: [], rowCount: 1 };
          if (query.startsWith("update users")) return { rows: [], rowCount: 1 };
          throw new Error("Unexpected query in access-code redemption test.");
        },
        release() {}
      };
    }
  };
}

const recordActivity = async () => {};

test("a new access code activates for its first learner", async () => {
  const pool = createMemoryPool();
  const result = await redeemAccessCode(pool, "learner-one", "test-code-hash", recordActivity);

  assert.deepEqual(result, { ok: true });
  assert.equal(pool.state.code.status, "activated");
  assert.equal(pool.state.code.activatedBy, "learner-one");
  assert.deepEqual(pool.state.memberships.get("learner-one"), { active: true, codeId: "code-id" });
});

test("a second learner cannot redeem an activated code", async () => {
  const pool = createMemoryPool();
  await redeemAccessCode(pool, "learner-one", "test-code-hash", recordActivity);
  const result = await redeemAccessCode(pool, "learner-two", "test-code-hash", recordActivity);

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "CODE_ALREADY_USED");
  assert.equal(pool.state.code.activatedBy, "learner-one");
  assert.equal(pool.state.memberships.has("learner-two"), false);
});

test("simultaneous redemption attempts grant exactly one learner access", async () => {
  const pool = createMemoryPool();
  const results = await Promise.all([
    redeemAccessCode(pool, "learner-one", "test-code-hash", recordActivity),
    redeemAccessCode(pool, "learner-two", "test-code-hash", recordActivity)
  ]);

  assert.equal(results.filter(result => result.ok).length, 1);
  assert.equal(results.filter(result => !result.ok && result.error.code === "CODE_ALREADY_USED").length, 1);
  assert.ok(["learner-one", "learner-two"].includes(pool.state.code.activatedBy));
  assert.equal(pool.state.memberships.size, 1);
  assert.equal(pool.state.memberships.has(pool.state.code.activatedBy), true);
});

test("an activated code cannot be redeemed again after membership is disabled", async () => {
  const pool = createMemoryPool();
  await redeemAccessCode(pool, "learner-one", "test-code-hash", recordActivity);
  pool.state.memberships.get("learner-one").active = false;
  const result = await redeemAccessCode(pool, "learner-one", "test-code-hash", recordActivity);

  assert.equal(result.ok, false);
  assert.equal(result.error.code, "CODE_ALREADY_USED");
  assert.equal(pool.state.code.activatedBy, "learner-one");
  assert.equal(pool.state.memberships.get("learner-one").active, false);
});

test("schema enforces unique code ownership and does not include destructive SQL", () => {
  const schema = fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8");

  assert.match(schema, /CREATE UNIQUE INDEX IF NOT EXISTS memberships_code_id_unique/i);
  assert.match(schema, /CREATE TRIGGER access_codes_activation_immutable/i);
  assert.match(schema, /CREATE TRIGGER memberships_code_owner_guard/i);
  assert.match(schema, /NEW\.activated_by IS DISTINCT FROM OLD\.activated_by/i);
  assert.doesNotMatch(schema, /\b(?:DROP|TRUNCATE)\b/i);
});
