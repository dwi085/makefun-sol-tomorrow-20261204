// SOL Tomorrow: The Sharpest Call Wins
// make.fun bounty u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
// Writes one short SOL price call for tomorrow (5 Dec 2026) to /output/entry.txt.
// Deterministic: no network, no clock, no randomness at run time. The call was
// fixed at build time from live market data checked on 4 Dec 2026 ~16:55 WIB.

import { mkdirSync, writeFileSync } from "node:fs";

// Live reference price at build time: SOL ~$66.60 (Binance SOL/USDT $66.58 at
// 09:55 UTC / 16:55 WIB, 4 Dec 2026; CoinGlass $66.85 at 16:13 WIB).
// Context: Dec 3 flushed to $62.35 then closed $68.76; Dec 4 range $62.35-$70.90.
// 30-day return about -29%, 7-day low $64.45, 7-day high $73.65.
// Call: a modest oversold snap-back toward the $69-70 supply zone.
// Invalidation: a daily close below the 7-day low $64.45 kills the bounce.
const ENTRY =
  "SOL closes Dec 5 at $69.50: the Dec 3 flush to $62.35 cleared weak hands " +
  "and buyers defended $66 twice today, so the oversold snap-back runs " +
  "toward the $69-70 supply zone. Wrong if SOL closes below $64.45, the 7-day low.";

// Gate from kit RULES.txt: /output/entry.txt must be UTF-8 text of 1 to 300
// characters, not only whitespace. Keep the entry inside that bound.
const MIN_CHARS = 1;
const MAX_CHARS = 300;

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

const text = ENTRY;
if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
  throw new Error(`entry length ${text.length} outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (!text.trim()) {
  throw new Error("entry is only whitespace");
}

// Do not remove /output itself (grader runs as a restricted user; removing
// the directory breaks its permissions). Only create it if missing.
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, text, "utf8");
