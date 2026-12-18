CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY,
  email text NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL DEFAULT 'learner' CHECK (role IN ('learner', 'admin')),
  email_verified_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_activity_at timestamptz,
  last_lesson_number smallint CHECK (last_lesson_number BETWEEN 1 AND 8),
  disabled_at timestamptz
);

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS last_lesson_number smallint CHECK (last_lesson_number BETWEEN 1 AND 8);

CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_unique ON users (lower(email));
CREATE INDEX IF NOT EXISTS users_email_search ON users (email text_pattern_ops);

CREATE TABLE IF NOT EXISTS email_tokens (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose text NOT NULL CHECK (purpose IN ('verify_email', 'reset_password')),
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS email_tokens_user_purpose ON email_tokens (user_id, purpose);

CREATE TABLE IF NOT EXISTS lesson_progress (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_number smallint NOT NULL CHECK (lesson_number BETWEEN 1 AND 8),
  started_at timestamptz,
  completed_at timestamptz,
  PRIMARY KEY (user_id, lesson_number)
);

CREATE TABLE IF NOT EXISTS saved_paths (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  path_id smallint NOT NULL CHECK (path_id BETWEEN 0 AND 4),
  saved_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, path_id)
);

CREATE TABLE IF NOT EXISTS access_codes (
  id uuid PRIMARY KEY,
  code_hash text NOT NULL UNIQUE,
  code_prefix text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'activated', 'revoked')),
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  activated_by uuid REFERENCES users(id),
  activated_at timestamptz,
  revoked_at timestamptz,
  CHECK (
    (status = 'new' AND activated_by IS NULL AND activated_at IS NULL AND revoked_at IS NULL)
    OR (status = 'activated' AND activated_by IS NOT NULL AND activated_at IS NOT NULL AND revoked_at IS NULL)
    OR (status = 'revoked' AND activated_by IS NULL AND activated_at IS NULL AND revoked_at IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS access_codes_status_created ON access_codes (status, created_at DESC);
CREATE INDEX IF NOT EXISTS access_codes_activated_by ON access_codes (activated_by);

CREATE TABLE IF NOT EXISTS memberships (
  user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  active boolean NOT NULL DEFAULT true,
  source text NOT NULL CHECK (source IN ('code', 'admin')),
  code_id uuid REFERENCES access_codes(id),
  granted_by uuid REFERENCES users(id),
  granted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  CHECK ((active AND revoked_at IS NULL) OR (NOT active AND revoked_at IS NOT NULL))
);

CREATE TABLE IF NOT EXISTS learning_activity (
  id bigserial PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  event_type text NOT NULL CHECK (event_type IN (
    'lesson_started', 'lesson_completed', 'path_saved', 'path_removed',
    'access_granted', 'access_revoked'
  )),
  lesson_number smallint CHECK (lesson_number BETWEEN 1 AND 8),
  path_id smallint CHECK (path_id BETWEEN 0 AND 4),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS learning_activity_user_recent ON learning_activity (user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id bigserial PRIMARY KEY,
  admin_id uuid NOT NULL REFERENCES users(id),
  action text NOT NULL,
  target_user_id uuid REFERENCES users(id),
  code_id uuid REFERENCES access_codes(id),
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS admin_audit_recent ON admin_audit_log (created_at DESC);
