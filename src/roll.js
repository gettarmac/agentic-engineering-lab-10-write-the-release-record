import { toCsv } from "../vendor/plain-csv/index.js";

/** The class roll an instructor prints: one row per child booked into a lesson slot, by surname. */
export function rollCsv(lessons, students) {
  const byId = new Map(students.map((student) => [student.id, student]));
  const rows = lessons
    .map((lesson) => ({ lesson, student: byId.get(lesson.studentId) }))
    .filter(({ student }) => student)
    .sort((a, b) => a.student.lastName.localeCompare(b.student.lastName));
  return toCsv([
    ["Surname", "First name", "Starts", "Medical note"],
    ...rows.map(({ lesson, student }) => [
      student.lastName,
      student.firstName,
      lesson.startsAt.slice(11, 16),
      student.medicalNote,
    ]),
  ]);
}
