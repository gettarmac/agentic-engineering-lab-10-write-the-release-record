export const pools = [
  { id: 1, name: "Leisureland Galway", school: "Salthill Swim School", remindersOn: true },
  { id: 2, name: "Kingfisher Pool", school: "Salthill Swim School", remindersOn: true },
];

export const students = [
  {
    id: 10,
    firstName: "Aoife",
    lastName: "Byrne",
    parentName: "Niamh",
    parentEmail: "niamh.byrne@example.ie",
    medicalNote: "Asthma, inhaler in her bag",
  },
  {
    id: 11,
    firstName: "Daan",
    lastName: "de Vries",
    parentName: "Sanne",
    parentEmail: "sanne@example.nl",
    medicalNote: "",
  },
];

export const lessons = [
  { id: 100, studentId: 10, poolId: 1, startsAt: "2026-12-10T17:30" },
  { id: 101, studentId: 11, poolId: 2, startsAt: "2026-12-10T09:15" },
  { id: 102, studentId: 10, poolId: 1, startsAt: "2026-12-17T17:30" },
];
