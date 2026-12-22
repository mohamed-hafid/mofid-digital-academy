# MOFID Digital Academy

The existing English/French academy interface is served by an Express application backed by PostgreSQL. Account access, learner progress, code redemption, and administrator actions are checked by the server; the browser is not the authority for those decisions.

## Local setup (Windows PowerShell)

Requirements: Node.js 20 or later and PostgreSQL 13 or later.

1. Create a PostgreSQL database and user, then grant the user access to the database.
2. From this folder, install dependencies and create a private environment file:

   ```powershell
   npm install
   Copy-Item .env.example .env
   ```

3. Edit `.env`:
   - Set `DATABASE_URL` to the database created above.
   - Generate separate values for `SESSION_SECRET` and `ACCESS_CODE_PEPPER`:

     ```powershell
     node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"
     ```

     Run this twice and use one value for each setting. Keep both values private. Do not change `ACCESS_CODE_PEPPER` after generating codes unless you have a deliberate code-hash migration plan.
   - Set `PUBLIC_APP_URL` to the exact URL used by learners.
   - Set the SMTP host, port, TLS mode, username, password, and sender address for the academy domain. Never commit `.env` or paste SMTP credentials into source control.

4. Initialize the schema and start the application:

   ```powershell
   npm run db:init
   npm start
   ```

   Open `http://localhost:3000`. The sample SMTP values in `.env.example` are placeholders; email verification and password recovery require working SMTP credentials.

## First administrator

1. Register the owner's account from `#account`.
2. Verify its email using the message delivered by SMTP.
3. On the trusted VPS shell, promote that verified account:

   ```powershell
   npm run admin:promote -- owner@example.com
   ```

Administrator privileges are assigned in PostgreSQL, never from a browser form. Do not expose shell access, database credentials, or environment variables to learners.

## Brevo SMTP setup

- `SMTP_HOST=smtp-relay.brevo.com`
- `SMTP_PORT=587`
- `SMTP_SECURE=false`
- `SMTP_USER` is the Brevo SMTP login shown in the Brevo SMTP/transactional email settings.
- `SMTP_PASS` is a Brevo SMTP key, never a Brevo dashboard password or an API key printed in application logs.
- `SMTP_FROM` must use a sender address authorized and verified in Brevo.
- Run `npm run smtp:verify` to authenticate with SMTP without sending an email. It succeeds only when Nodemailer can verify the SMTP connection.

## First administrator bootstrap

1. Register the owner's account through the public account page.
2. Verify the email delivered through SMTP.
3. Run `npm run admin:promote -- verified-owner@example.com` only on a trusted machine or server shell.
4. Do not place the owner's password, SMTP key, session secret, access-code pepper, or database URL in source control.

## Deployment notes

- On Render, create a Blueprint from `render.yaml`. It creates only the web service (not a database), runs `npm ci` and `npm start`, and disables automatic deployments. The server binds to `0.0.0.0` and uses Render's `PORT`.
- Enter the existing `DATABASE_URL`, distinct `SESSION_SECRET` and `ACCESS_CODE_PEPPER`, and SMTP settings in Render's secret prompts; never put their values in source control. Render's `RENDER_EXTERNAL_URL` supplies the public HTTPS origin unless you use a custom domain, in which case set `PUBLIC_APP_URL` in the dashboard. Do not generate replacement secrets as part of deployment.
- The app requires the existing Supabase PostgreSQL connection and verified TLS CA certificate at `certs/prod-ca-2021.crt`. Do not run `npm run db:init` against the existing database during deployment; it can change the schema. Back up the database before any separately approved schema work.
- Production mode enables secure session cookies and trusts one reverse proxy. Render terminates HTTPS; use the exact HTTPS service origin for `PUBLIC_APP_URL`.
- Terminate HTTPS at the VPS reverse proxy, set `NODE_ENV=production`, `COOKIE_SECURE=true`, and use an HTTPS `PUBLIC_APP_URL`.
- PostgreSQL connections always use verified TLS with the bundled CA certificate; there is no `DATABASE_SSL` switch to disable certificate verification.
- Keep PostgreSQL and SMTP credentials in the VPS's environment/secret manager. Back up PostgreSQL and test restores.
- The server uses same-origin requests, secure HTTP-only session cookies, CSRF tokens, rate limits, email-token expiry, and server-side role/entitlement checks. Use a single trusted reverse proxy or adjust the Express `trust proxy` setting to match the actual network.
- Access codes are cryptographically random, stored only as keyed hashes, and shown in full once at creation. Save them securely before leaving the administrator page.
- `npm test` runs focused tests for password hashing, access-code format and hashing, token hashing, and input validation.

## Scope and content

The existing learning paths, English/French interface, lesson previews, and attributed YouTube videos remain in the browser. The third-party videos are public resources and are not protected or owned by MOFID Digital Academy. The current locked lessons are previews; any new paid lesson materials must be stored and delivered by authenticated server endpoints before they can be considered private. Membership prices remain illustrative, and this prototype does not process payments.

The contact form remains simulated and does not send messages.
