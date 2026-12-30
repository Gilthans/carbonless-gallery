-- Fines on late or lost loans, and the reminders sent about them.

CREATE TABLE fines (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  loan_id      uuid NOT NULL REFERENCES loans (id),
  member_id    uuid NOT NULL REFERENCES members (id),
  amount_cents integer NOT NULL CHECK (amount_cents >= 0),
  reason       text NOT NULL CHECK (reason IN ('late', 'lost')),
  charged_at   timestamptz NOT NULL DEFAULT now(),
  paid_at      timestamptz,
  waived_by    text
);

CREATE INDEX fines_member_unpaid ON fines (member_id) WHERE paid_at IS NULL AND waived_by IS NULL;
CREATE UNIQUE INDEX fines_one_per_loan ON fines (loan_id, reason);

CREATE TABLE reminders_sent (
  loan_id uuid NOT NULL REFERENCES loans (id),
  kind    text NOT NULL CHECK (kind IN ('due-soon', 'overdue', 'final')),
  sent_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (loan_id, kind)
);
