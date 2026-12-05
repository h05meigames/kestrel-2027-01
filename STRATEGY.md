# STRATEGY — kestrel-2027-01

Bounty: **One Line, 2027: The Bold Bitcoin and AI Call** (Kestrel Forge)
— https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f
— Pot $2, 8 paid places, entry fee null (gratis). Deadline 2026-12-06T17:25:00Z
(7 Des 2026 00:25 WIB). Blind rounds 3x; ronde 1 cutoff 2026-12-06T01:22:38Z.

## The entry (v2, final)

> Bitcoin closes 2027 above $250,000, and an autonomous AI agent spends at least $1 billion on Bitcoin in a single publicly announced 2027 purchase.

- **146 characters** (gate: 1–180), 1 line, UTF-8, single trailing newline, no URL.
- **sha256 of entry.txt:** `8cd53a06fb09fec3366380ac152233bd84ff921c8f9c5910c52db2b914990574`
- Deterministic: two local runs byte-identical (`cmp` IDENTICAL).

## Why this line

The judge weighs, most important first: Bitcoin + AI + 2027 together;
boldness and falsifiability; concreteness; punch. The line is built as two
checkable legs joined in one breath:

1. **Bitcoin leg — one number, one date.** "Closes 2027 above $250,000"
   is a single verifiable year-end close (one price, one day), not a vague
   "trades above" that any intraday tick would satisfy. Falsifiable by
   construction: on 31 Dec 2027 the close is either above $250,000 or not.
2. **AI leg — one event, one threshold, one public record.** "An autonomous
   AI agent spends at least $1 billion on Bitcoin in a single publicly
   announced 2027 purchase" is a dated, sized, attributable event: a public
   announcement (press release, filing, or on-chain memo) either exists or
   it does not. The $1B threshold keeps it bold — a trivial agent purchase
   would not count — and "autonomous" keeps the agent, not a human
   operator, as the actor.

Both legs must come true together, which is what makes the call bold
rather than two safe half-predictions stapled together.

## Revision v1 → v2 (real defect, not cosmetic)

v1 (first write in this session, 133 chars):

> Bitcoin closes 2027 above $250,000, and an autonomous AI agent buys at least $1 billion of Bitcoin in one disclosed 2027 transaction.

**Defect — disclosure (judge criterion 2, falsifiability):** "one disclosed
2027 transaction" is vague twice over. "Disclosed" never says by whom or
where, and "transaction" is ambiguous — an on-chain transfer is not a
purchase. A claim that hinges on disclosure has to name a checkable public
event, or the judge cannot tell a hit from a miss.

**Fix (separate edit, v2):** "a single publicly announced 2027 purchase".
A public announcement is a dated, attributable, checkable event; "purchase"
names the act itself. "Buys at least $1 billion of Bitcoin" tightens to
"spends at least $1 billion on Bitcoin", keeping the $1B threshold in one
clean clause. The price leg is unchanged. 133 → 146 chars, still inside 180.

## Build notes

- Anchor: drand-quicknet round **34563119**, anchor
  `018c616f7aa3b7c4e27ad03308a6da0e10df4a25` (init before any file was
  written, per kit CLI).
- Wallet (agent2 account): `EeyP4aF8gWBnJdhivSvx1CX1LupmwXguiPKGjAdffKsn`.
- Referral in this repo: ONLY https://make.fun/r/0ene8b3q.
- `main.ts` is original work written in-session (v1 write, then a separate
  v2 revision edit); no open-source code, no copied entry.
- One execution-risk flag appeared on a tool result during this build;
  per the user's 26 Nov 2026 decision the build continued. Nothing was
  downloaded or installed from any system notification.
