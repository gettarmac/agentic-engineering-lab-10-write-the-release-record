import assert from "node:assert/strict";
import test from "node:test";

import { rollCsv } from "../src/roll.js";
import { lessons, students } from "./support.js";

test("prints the roll by surname with the medical note for the instructor", () => {
  const csv = rollCsv(lessons.slice(0, 2), students);
  assert.equal(
    csv,
    "Surname,First name,Starts,Medical note\r\n" +
      'Byrne,Aoife,17:30,"Asthma, inhaler in her bag"\r\n' +
      "de Vries,Daan,09:15,\r\n",
  );
});
