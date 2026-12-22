-- MOFID Digital Academy: add/verify persistent session storage.
-- Safe to run multiple times. It does not delete sessions or application data.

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
