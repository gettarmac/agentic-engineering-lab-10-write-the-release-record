# Pull requests in release 31

| PR | Title | Tier | Written by | Reviewed by |
|---|---|---|---|---|
| #212 | Reminder email the evening before each lesson | High | An agent, briefed by Tomás Ó Briain | Femke Jansen, line by line |
| #213 | Table for reminders sent (migration 0007) | Medium | An agent, briefed by Tomás Ó Briain | Femke Jansen |
| #214 | Roll: rename the "Note" column to "Medical note" | Low | An agent | Merged on checks and the AI reviewer; no person read it |
| #215 | CI: run on Node 22 | Low | An agent | Merged on checks and the AI reviewer; no person read it |

The brief for #212 is ticket LAN-318, written by Ciara Walsh (product): "Email each parent the
evening before their child's lesson, so fewer children miss lessons without notice."

You approve the release as its named owner. Pieter Bakker is on call the week of 7 December.

From the agent's description of #212: "Added stachette 4.1.0 to vendor/ for the email template,
and patched it with a `|time` filter for start times. Included the medical note so parents can
keep it up to date."
