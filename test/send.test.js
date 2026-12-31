import assert from "node:assert/strict";
import test from "node:test";

import { sendAll } from "../src/notices/send.js";

const reminder = (lessonId) => ({ lessonId, to: "parent@example.ie", subject: "s", text: "t" });

test("hands every reminder to the provider", async () => {
  const handed = [];
  const provider = { send: async (message) => handed.push(message.to) };
  const result = await sendAll([reminder(1), reminder(2)], provider, { firstWaitMs: 1 });
  assert.deepEqual(result, { sent: [1, 2], failed: [] });
  assert.equal(handed.length, 2);
});

test("retries a failed hand-over and reports one that never goes", async () => {
  let calls = 0;
  const provider = {
    send: async (message) => {
      calls += 1;
      if (message.subject === "never") throw new Error("refused");
      if (calls === 1) throw new Error("timeout");
    },
  };
  const result = await sendAll([reminder(1), { ...reminder(2), subject: "never" }], provider, { firstWaitMs: 1 });
  assert.deepEqual(result, { sent: [1], failed: [2] });
});
