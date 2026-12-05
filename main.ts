// Bitcoin Closing Price on 7 December — make.fun entry.
//
// Writes one exact price call plus one sentence of reasoning to
// /output/entry.txt. The price is a hardcoded constant: the grader
// sandbox has no network, so no price can be fetched at run time.
//
// Grounding (checked 6 Dec 2026, ~03:38 WIB / 5 Dec 20:38 UTC):
// BTC spot ~$43,190 (Coinbase) / ~$43,244 (CoinGecko), down sharply
// in 24h after Friday's flash crash to a $40,833 low on Binance
// BTC/USDT, with ~$3.79B of liquidations across crypto derivatives.
// The recovery stalled near $44,600, where sellers re-emerged after
// the low. The call below prices the 7 Dec daily close just under
// that supply shelf.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The entry: exactly one exact price in USD plus one sentence of
// concrete reasoning. 1-240 characters, no range, no second guess.
const ENTRY =
  "$44,318. Friday's $3.79B liquidation flush cleared out leverage, " +
  "but the relief bounce stalls at the $44,600 supply shelf where " +
  "sellers capped the recovery after the $40,833 low, so BTC closes " +
  "just under that ceiling.";

function validateEntry(text: string): void {
  // The gate refuses anything outside 1-240 characters, so fail loudly
  // here instead of silently writing an entry the judge never sees.
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-240`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // Exactly one price call: the text must open with a single dollar
  // amount followed by a full stop, and hold one sentence of reasoning.
  if (!/^\$\d{1,3}(,\d{3})*\./.test(text)) {
    throw new Error("entry must open with one exact price, e.g. $44,318.");
  }
  if (!text.trimEnd().endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  // The grader reads outputs as another user: keep the file world-readable.
  chmodSync(OUTPUT_FILE, 0o644);
  console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_FILE}`);
}

main();
