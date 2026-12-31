# The number reminders are meant to move

Ticket LAN-318 says reminders are for cutting the lessons children miss without notice: the
lesson ran, the child was booked into it, and nobody came.

The schools' dashboard shows "Missed lessons, last 4 weeks: 24.4%". Its query:

```sql
SELECT round(100.0 * count(*) FILTER (WHERE status <> 'attended') / count(*), 1)
FROM bookings
WHERE lesson_date BETWEEN '2026-11-02' AND '2026-11-29';
```

Bookings in those four weeks, by status (run on 7 December 2026):

| status | bookings |
|---|---|
| attended | 1,512 |
| no_show | 168 |
| cancelled_by_parent | 96 |
| cancelled_by_school | 224 |
| total | 2,000 |

`cancelled_by_parent` is a cancellation made in the app before the lesson. `cancelled_by_school`
is a lesson the school called off; 200 of those are the week Kingfisher Pool closed for repairs.
