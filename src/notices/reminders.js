import { addDays, dayOf } from "../../vendor/day-key/index.js";
import { render } from "../../vendor/stachette/index.js";
import { REMINDER_SUBJECT, REMINDER_TEMPLATE } from "./template.js";

/**
 * The reminder emails to send on the evening of `today`: one for each lesson
 * that starts tomorrow, addressed to the child's parent.
 *
 * lessons:  [{ id, studentId, poolId, startsAt: "YYYY-MM-DDTHH:MM" }]
 * students: [{ id, firstName, lastName, parentName, parentEmail, medicalNote }]
 * pools:    [{ id, name, school }]
 */
export function dueReminders({ lessons, students, pools, today }) {
  const tomorrow = addDays(today, 1);
  const studentById = new Map(students.map((student) => [student.id, student]));
  const poolById = new Map(pools.map((pool) => [pool.id, pool]));

  return lessons
    .filter((lesson) => dayOf(lesson.startsAt) === tomorrow)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
    .flatMap((lesson) => {
      const student = studentById.get(lesson.studentId);
      const pool = poolById.get(lesson.poolId);
      if (!student || !pool) return [];
      const values = { ...student, startsAt: lesson.startsAt, poolName: pool.name, school: pool.school };
      return [
        {
          lessonId: lesson.id,
          to: student.parentEmail,
          subject: render(REMINDER_SUBJECT, values),
          text: render(REMINDER_TEMPLATE, values),
        },
      ];
    });
}
