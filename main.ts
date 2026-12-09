// The One-Sentence Debugging Rule — retry idempotency.
// Trap: a timeout hides whether attempt one landed.
// Move: same idempotency key on every retry, logged before sending.
import { mkdirSync, writeFileSync } from "node:fs";

const move =
  "Give every retry the same idempotency key and log it before sending";
const trap =
  "a timeout hides whether attempt one landed, so an unkeyed retry can charge twice";

const rule = `${move}: ${trap}.`;
if (rule.length > 200) throw new Error("rule over the 200-character gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", rule, "utf8");
console.log(rule);
console.log(rule.length);
