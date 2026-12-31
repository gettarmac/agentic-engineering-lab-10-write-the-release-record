import { withRetries } from "../../vendor/backoff-lite/index.js";

/**
 * Hands each reminder to the email provider (Sendhaven), trying each
 * hand-over up to three times in all. Returns the lesson ids sent and the ones that failed.
 */
export async function sendAll(reminders, provider, options = {}) {
  const sent = [];
  const failed = [];
  for (const reminder of reminders) {
    try {
      await withRetries(() => provider.send({ to: reminder.to, subject: reminder.subject, text: reminder.text }), options);
      sent.push(reminder.lessonId);
    } catch {
      failed.push(reminder.lessonId);
    }
  }
  return { sent, failed };
}
