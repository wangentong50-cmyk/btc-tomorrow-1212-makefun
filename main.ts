import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Spot context, 12 Dec 2026: BTC ~$47k after a $45,649 washout, Fear & Greed
// at 5, and a -6.3% difficulty adjustment landing today. Tomorrow is the
// Sunday weekly close: miner sell pressure eases just as crowded shorts have
// to decide whether to carry extreme-fear positioning into a new week.
const price = "$48,240";
const catalyst =
  "today's -6.3% difficulty cut relieves miner selling while fear-at-5 shorts cover into Sunday's weekly close";
const entry = `BTC closes tomorrow at ${price}: ${catalyst}.`;

// Structural check: exactly one exact dollar price, one direction-bearing
// catalyst, and no hedging words a strategist would strike out.
const prices = entry.match(/\$\d{2},\d{3}/g) ?? [];
if (prices.length !== 1) throw new Error(`gate: ${prices.length} exact prices, want 1`);
if (/\b(maybe|might|could|perhaps|possibly)\b/i.test(entry)) {
  throw new Error("gate: hedged call");
}
if (!entry.endsWith(".") || entry.includes(". ")) throw new Error("gate: not one sentence");

// Gate: one sentence, at most 160 characters.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars outside 1-160 or multiline`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
