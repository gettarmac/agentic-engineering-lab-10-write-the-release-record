import assert from "node:assert/strict";
import test from "node:test";

import { dueReminders } from "../src/notices/reminders.js";
import { lessons, pools, students } from "./support.js";

test("sends one reminder for each lesson tomorrow, earliest first", () => {
  const due = dueReminders({ lessons, students, pools, today: "2026-12-09" });
  assert.deepEqual(
    due.map((reminder) => reminder.lessonId),
    [101, 100],
  );
});

test("addresses the reminder to the parent", () => {
  const [reminder] = dueReminders({ lessons, students, pools, today: "2026-12-09" });
  assert.equal(reminder.to, "sanne@example.nl");
  assert.match(reminder.text, /^Hello Sanne,/);
});

test("gives the child's first name, the start time and the pool", () => {
  const reminder = dueReminders({ lessons, students, pools, today: "2026-12-09" })[1];
  assert.match(reminder.text, /Aoife/);
  assert.match(reminder.text, /17:30/);
  assert.match(reminder.text, /Leisureland Galway/);
  assert.equal(reminder.subject, "Swimming lesson tomorrow at Leisureland Galway");
});

test("sends nothing for a day with no lessons tomorrow", () => {
  assert.deepEqual(dueReminders({ lessons, students, pools, today: "2026-12-12" }), []);
});
