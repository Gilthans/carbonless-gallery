-- Members' reminder preferences: none means the library's defaults.

CREATE TABLE reminder_prefs (
  member_id  uuid PRIMARY KEY REFERENCES members (id),
  opted_out  boolean NOT NULL DEFAULT false,
  digest     boolean NOT NULL DEFAULT false,
  send_hour  smallint CHECK (send_hour BETWEEN 0 AND 23),
  updated_at timestamptz NOT NULL DEFAULT now()
);
