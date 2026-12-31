# Lanes lesson service

> **This is practice code.** It belongs to lab 10 of [Agentic engineering](https://gettarmac.com/agentic-engineering), Tarmac's free course on building software with AI coding tools. The business, the people and the data are made up. You check a release and write down what went into it.

Lanes is booking software for swim schools in Ireland and the Netherlands. This service holds
the lessons: the class roll each instructor prints, and, new in release 31, a reminder email to
each parent the evening before their child's lesson.

```js
import { dueReminders } from "./src/notices/reminders.js";

dueReminders({ lessons, students, pools, today: "2026-12-09" });
```

Run the tests with `node --test`. Node 22 or later, nothing to install. Libraries are copied
into `vendor/`, one folder each with its own `package.json`.

Release 31 goes out on Wednesday 9 December 2026. Everything you need for its release record is
in `release/`. `AGENTS.md` is the rule file every agent reads (`CLAUDE.md` points Claude Code
at it).
