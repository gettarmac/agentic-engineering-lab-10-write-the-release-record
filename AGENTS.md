# Rules for agents in this repository

- Node 22 or later. Nothing is installed: a library is copied into `vendor/`, one folder each,
  with its own `package.json`, and imported by relative path.
- Run `node --test` before you say a change is done, and quote the summary lines.
- Times are the pool's local time, written `YYYY-MM-DDTHH:MM`. Dates are `YYYY-MM-DD`.
- Never edit or delete a test to make it pass. If a test is wrong, write `CHECK DISPUTED:` and stop.
