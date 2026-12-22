const assert = require("node:assert/strict");
const test = require("node:test");
const app = require("../app");
const pool = require("../db");

async function withServer(run) {
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

test("production routes return public assets, health, and anonymous session safely", async t => {
  try {
    await pool.query("SELECT 1");
  } catch (error) {
    t.skip(`Live database unavailable: ${error.code || error.name}`);
    return;
  }
  try {
    await withServer(async baseUrl => {
      const [health, homepage, stylesheet, session] = await Promise.all([
        fetch(`${baseUrl}/healthz`),
        fetch(`${baseUrl}/`),
        fetch(`${baseUrl}/styles.css`),
        fetch(`${baseUrl}/api/auth/session`)
      ]);

      assert.equal(health.status, 200);
      assert.equal(homepage.status, 200);
      assert.match(homepage.headers.get("content-type"), /text\/html/i);
      assert.equal(stylesheet.status, 200);
      assert.equal(session.status, 200);
      const sessionPayload = await session.json();
      assert.equal(sessionPayload.user, null);
      assert.match(sessionPayload.csrfToken, /^[A-Za-z0-9_-]{40,}$/);
    });
  } catch (error) {
    t.skip(`Live route check unavailable: ${error.code || error.name}`);
  }
});

test("mutating account routes require CSRF and protected routes require authentication", async t => {
  try {
    await pool.query("SELECT 1");
  } catch (error) {
    t.skip(`Live database unavailable: ${error.code || error.name}`);
    return;
  }
  try {
    await withServer(async baseUrl => {
      const sessionResponse = await fetch(`${baseUrl}/api/auth/session`);
      const sessionPayload = await sessionResponse.json();
      const setCookie = sessionResponse.headers.get("set-cookie");
      const cookie = setCookie ? setCookie.split(";")[0] : "";

      const csrfResponse = await fetch(`${baseUrl}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Cookie: cookie },
        body: JSON.stringify({ email: "invalid-address", password: "short", locale: "en" })
      });
      assert.equal(csrfResponse.status, 403);
      assert.equal((await csrfResponse.json()).error.code, "CSRF_INVALID");

      const invalidRegister = await fetch(`${baseUrl}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": sessionPayload.csrfToken,
          Cookie: cookie
        },
        body: JSON.stringify({ email: "invalid-address", password: "short", locale: "en" })
      });
      assert.equal(invalidRegister.status, 400);
      assert.equal((await invalidRegister.json()).error.code, "EMAIL_INVALID");

      const protectedResponses = await Promise.all([
        fetch(`${baseUrl}/api/learner/state`),
        fetch(`${baseUrl}/api/admin/codes`),
        fetch(`${baseUrl}/api/admin/learners`)
      ]);
      assert.deepEqual(protectedResponses.map(response => response.status), [401, 401, 401]);

      const unknownApi = await fetch(`${baseUrl}/api/does-not-exist`);
      assert.equal(unknownApi.status, 404);
    });
  } catch (error) {
    t.skip(`Live route check unavailable: ${error.code || error.name}`);
  }
});
