# Data map: personal fields and where they go (before release 31)

| Field | Lives in | Who can read it | Outside services that receive it |
|---|---|---|---|
| Child's first name, surname | `students` | Pool staff, instructors (class roll) | None |
| Child's medical note | `students` | Pool staff, instructors (class roll) | None |
| Parent's name, email address | `students` | Pool staff | None |
| Lesson time and pool | `lessons` | Pool staff, instructors | None |
| Error details | Error tracker | Engineering | Error tracker (keeps 90 days); names and emails are scrubbed before sending |

Sendhaven, the email provider release 31 starts using, keeps the text of each message it
sends for 30 days (its data processing terms, section 4.2), and is not on this map yet.
