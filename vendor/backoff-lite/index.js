// backoff-lite 0.9.4 (MIT OR Apache-2.0).

const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function withRetries(call, { attempts = 3, firstWaitMs = 200 } = {}) {
  let wait = firstWaitMs;
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await call(attempt);
    } catch (error) {
      if (attempt >= attempts) throw error;
      await pause(wait);
      wait *= 2;
    }
  }
}
