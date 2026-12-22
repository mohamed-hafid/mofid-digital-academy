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

CREATE TABLE IF NOT EXISTS http_sessions (
  sid varchar NOT NULL COLLATE "default",
  sess json NOT NULL,
  expire timestamp(6) NOT NULL
);

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
      FROM pg_constraint
     WHERE conname = 'http_sessions_pkey'
       AND conrelid = 'http_sessions'::regclass
  ) THEN
    ALTER TABLE http_sessions ADD CONSTRAINT http_sessions_pkey PRIMARY KEY (sid);
  END IF;
END;
$$;

CREATE INDEX IF NOT EXISTS http_sessions_expire_idx ON http_sessions (expire);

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

CREATE UNIQUE INDEX IF NOT EXISTS memberships_code_id_unique
  ON memberships (code_id)
  WHERE code_id IS NOT NULL;

CREATE OR REPLACE FUNCTION prevent_access_code_rebinding()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF TG_OP = 'DELETE' THEN
    IF OLD.status = 'activated' THEN
      RAISE EXCEPTION USING
        ERRCODE = '23514',
        MESSAGE = 'Activated access codes cannot be deleted.';
    END IF;
    RETURN OLD;
  END IF;

  IF OLD.status = 'activated' THEN
    IF NEW.id IS DISTINCT FROM OLD.id
      OR NEW.code_hash IS DISTINCT FROM OLD.code_hash
      OR NEW.status IS DISTINCT FROM OLD.status
      OR NEW.activated_by IS DISTINCT FROM OLD.activated_by
      OR NEW.activated_at IS DISTINCT FROM OLD.activated_at THEN
      RAISE EXCEPTION USING
        ERRCODE = '23514',
        MESSAGE = 'Activated access code ownership is immutable.';
    END IF;
  ELSIF OLD.status = 'revoked' AND NEW.status IS DISTINCT FROM OLD.status THEN
    RAISE EXCEPTION USING
      ERRCODE = '23514',
      MESSAGE = 'Revoked access codes cannot be reactivated.';
  END IF;

  RETURN NEW;
END;
$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
      FROM pg_trigger
     WHERE tgname = 'access_codes_activation_immutable'
       AND tgrelid = 'access_codes'::regclass
       AND NOT tgisinternal
  ) THEN
    CREATE TRIGGER access_codes_activation_immutable
      BEFORE UPDATE OR DELETE ON access_codes
      FOR EACH ROW
      EXECUTE FUNCTION prevent_access_code_rebinding();
  END IF;
END;
$$;

CREATE OR REPLACE FUNCTION enforce_membership_code_owner()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  code_status text;
  code_user_id uuid;
BEGIN
  IF NEW.code_id IS NULL THEN
    IF NEW.source = 'code' THEN
      RAISE EXCEPTION USING
        ERRCODE = '23514',
        MESSAGE = 'Code-based memberships require an activated access code.';
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.source <> 'code' THEN
    RAISE EXCEPTION USING
      ERRCODE = '23514',
      MESSAGE = 'Only code-based memberships may reference an access code.';
  END IF;

  SELECT status, activated_by
    INTO code_status, code_user_id
    FROM access_codes
   WHERE id = NEW.code_id
   FOR UPDATE;

  IF NOT FOUND OR code_status <> 'activated' OR code_user_id IS DISTINCT FROM NEW.user_id THEN
    RAISE EXCEPTION USING
      ERRCODE = '23514',
      MESSAGE = 'Access code is not activated for this learner.';
  END IF;

  RETURN NEW;
END;
$$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
      FROM pg_trigger
     WHERE tgname = 'memberships_code_owner_guard'
       AND tgrelid = 'memberships'::regclass
       AND NOT tgisinternal
  ) THEN
    CREATE TRIGGER memberships_code_owner_guard
      BEFORE INSERT OR UPDATE OF code_id, user_id, source ON memberships
      FOR EACH ROW
      EXECUTE FUNCTION enforce_membership_code_owner();
  END IF;
END;
$$;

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
