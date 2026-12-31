export const REMINDER_SUBJECT = "Swimming lesson tomorrow at {{poolName}}";

export const REMINDER_TEMPLATE = [
  "Hello {{parentName}},",
  "",
  "{{firstName}} {{lastName}} has a swimming lesson tomorrow at {{startsAt|time}} at {{poolName}}.",
  "",
  "Please check the medical note we hold is still right: {{medicalNote}}",
  "",
  "If {{firstName}} cannot come, reply to this email before the lesson.",
  "",
  "{{school}}",
].join("\n");
