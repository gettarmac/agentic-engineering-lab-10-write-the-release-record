-- Release 31: one row per reminder handed to Sendhaven, so a reminder is never sent twice.
CREATE TABLE reminders_sent (
  lesson_id   INTEGER PRIMARY KEY REFERENCES lessons (id),
  sent_at     TEXT    NOT NULL,
  provider_id TEXT    NOT NULL
);
