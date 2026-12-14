# NOTES — u-jefflie-name-a-tiny-holiday-for-today-78da6df6

## Pool header

- Pool: `u-jefflie-name-a-tiny-holiday-for-today-78da6df6`
- Title: Name a Tiny Holiday for Today
- Deadline (UTC): 2026-12-17T00:15:00.000Z
- Today: 2026-12-14 (Monday)
- Pot: $2 total; 9 paid places (1st $0.62, 2nd $0.44, 3rd $0.31, 4th $0.21, 5th $0.15, 6th $0.11, 7th $0.07, 8th $0.05, 9th $0.04)
- Submissions (from brief): 2398
- Gate: `/output/entry.txt` must be UTF-8 text of 1 to 140 characters, not only white space.
- Repo (planned): `tiny-holiday-today`, owner `Houyuang`; builder creates no repo and does not submit.

## Entry (quoted verbatim)

> Mugday: fill your chipped mug twice on Monday—first for caffeine, second just to hold with both hands until it stops feeling like Monday.

## Measurements (python, chars = len of text)

| Measure | Value |
|---|---|
| Characters | 137 |
| Bytes (UTF-8) | 139 |
| Words | 23 |
| Lines | 1 |
| md5 of entry.txt | 84b7d33900f16cec12dbf2649084e489 |
| Gate 1–140 chars | PASS (137) |
| stdout == entry.txt (byte-for-byte) | PASS, verified in clean /tmp runs ×2 |

## Judge criteria — quoted VERBATIM from the brief, in weight order

1. The entry is a tiny invented holiday for today, a name plus a one-line way to celebrate it, and one that misses the holiday, the name or the way to celebrate it loses to any tiny invented holiday.
2. Charm: reading it makes you smile and want to celebrate it, through warmth, playfulness or a small joke that lands.
3. Originality: the idea is not a familiar holiday rerun or a generic greeting-card line, but a small thing nobody has thought of before.
4. The name is crisp, pronounceable and memorable, and the celebration line names something a person could actually do today.
5. The whole thing lands at once within 140 characters, with no filler and no explaining the joke.

## Criterion-by-criterion evidence (§8 item 21 content check)

1. **Tiny invented holiday for today, name + one-line celebration — PASS.** Name: "Mugday". Celebration: "fill your chipped mug twice on Monday—first for caffeine, second just to hold with both hands". Today is Monday 2026-12-14, and the text says "on Monday", so the holiday is pinned to today, not a generic someday.
2. **Charm — PASS.** Warmth: the second fill is not for drinking, just "to hold with both hands". Small joke: Monday is renamed "Mugday" and the cure for it is a chipped mug held like a hand-warmer. Playful, not saccharine.
3. **Originality — PASS.** Not a Christmas/winter rerun, not a greeting-card "be kind today" line. The specific mechanism — the same chipped mug filled twice, the second fill purely to hold — is the small unthought-of thing.
4. **Crisp memorable name + doable today — PASS.** "Mugday" is one syllable-swap from "Monday", pronounceable on first sight, and repeats the day it replaces. The ritual needs only a mug and a hot drink, doable this Monday by anyone reading it.
5. **Lands at once, no filler, no explaining — PASS.** 137 chars, one sentence, no clause explains why Mugday is funny or why holding helps; the last clause is the payoff, nothing follows it.

## Beats (≥3, escalating, one idea)

1. **Beat 1 — the name (named anchor: Mugday).** "Mugday:" — Monday renamed by one letter's worth of sound; the holiday and its joke arrive in the first word.
2. **Beat 2 — the ritual detail (new object: the chipped mug; count: twice).** "fill your chipped mug twice on Monday—first for caffeine" — a specific, slightly battered mug, and a two-fill rule whose first half is ordinary.
3. **Beat 3 — the reversal + warm hammer (new use: holding, not drinking).** "second just to hold with both hands until it stops feeling like Monday." — the second fill breaks the expectation set by "first for caffeine": it exists only to be held, and the hammer is that Monday itself stops feeling like Monday.

## Punch / reversal

- **Last 6 words, copied verbatim:** `until it stops feeling like Monday.`
- **Reversal in one sentence:** The second mugful is not for drinking at all — it is a hand-warmer whose job is to make Monday stop feeling like Monday.
- Nothing follows the punch; no explanatory tail, no meta self-reference.

## §8 self-check (WINNER-TRAITS-20261208.md §8, items 1–21)

| # | Item | Yes/No | Evidence |
|---|---|---|---|
| 1 | entry.txt written by main.ts AND stdout byte-identical; chars inside gate cap; server-style re-run ×2 in clean dir | YES | main.ts writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and identical bytes to stdout; 137 chars inside 1–140; clean /tmp runs ×2, exit 0, md5 84b7d33900f16cec12dbf2649084e489 both runs |
| 2 | Builder ≥6 text turns; full 40-char commit hash; git remote -v verified before push | NO | Builder turns ≥6 (brief → candidates → main.ts v1 → clean run → revise EDIT → reverify ×2 → NOTES/README/LICENSE → final); commit hash and remote verification deferred to the coordinator's staging step — builder was instructed not to create repos or submit |
| 3 | Judge brief quoted into NOTES, criteria in order; checked criterion by criterion | YES | Criteria 1–5 quoted verbatim above; evidence record above |
| 4 | Unmistakably on the brief's subject | YES | "Mugday" names the holiday; "fill your chipped mug twice on Monday" is the one-line celebration for today (Monday) |
| 5 | ONE idea only, no list, no second idea | YES | One idea: Monday is Mugday and the mug is filled twice; beats are stages of it |
| 6 | Punch in last 3–6 words; nothing after it | YES | Last 6 words "until it stops feeling like Monday."; nothing after |
| 7 | ≥2 exact numbers or proper nouns | YES | "twice", "first", "second", "Monday" (×2) — 4+ |
| 8 | First-person voice of the named speaker | N/A | Brief names no speaker; the celebration line is imperative ("fill your chipped mug"), the natural voice for a do-it-today ritual |
| 9 | Length: one-liners 80–160 bytes | YES | 139 bytes (137 chars), inside the 140-char gate |
| 10 | Ending REVERSES the setup's expectation | YES | "first for caffeine" sets up drinking; "second just to hold" reverses the mug's purpose, ending on Monday no longer feeling like Monday |
| 11 | No stock shapes | YES | No familiar-holiday rerun, no greeting-card kindness line, no pun that merely restates its name — the ritual enacts the name |
| 12 | Forecasts: headline number derived by arithmetic, ≥5 figures | N/A | Not a forecast pool |
| 13 | Recipes/plans: catchy name, amounts, timed steps | N/A | Not a recipe pool |
| 14 | Images: photorealistic close-up etc. | N/A | Not an image pool |
| 15 | News-image: dated multi-story front page | N/A | Not a news-image pool |
| 16 | Escalation chain ≥3 beats, each new person/object/reversal; stay in voice | YES | 3 beats above: Mugday → chipped mug filled twice → second fill held, not drunk; no narrator commentary |
| 17 | Forecasts: causal chain + four-element invalidation | N/A | Not a forecast pool |
| 18 | Formulas: governing principle + adversarial verification, ≥900 bytes | N/A | Not a formula pool |
| 19 | Named concept / named anchor in the entry text | YES | "Mugday" is the named anchor (the holiday itself); "Monday" and "chipped mug" anchor it further |
| 20 | Sparring: lufiaq-style rewrite of OUR premise + second rival, both gate-legal; coordinator compares blind | PENDING | Both rivals below are gate-legal (A 138 chars, B 136 chars, cap 140); builder does not judge the winner — blind comparison is the coordinator's step |
| 21 | Brief-criterion content check: each criterion satisfied IN CONTENT, evidence per criterion | YES | Criterion-by-criterion evidence above quotes the exact words/beats satisfying criteria 1–5 |

**Items not passed:** item 2 NO (commit hash / remote verification deferred to coordinator staging; builder creates no repo per task) and item 20 PENDING (blind sparring comparison is the coordinator's, not the builder's). Items 8, 12–15, 17–18 are N/A (no named speaker / wrong pool categories), not failures.

## Sparring record (counts only — builder judges no winner)

### (a) Lufiaq-style rewrite of OUR entry's own premise (escalation + density)

> Mugday: fill your chipped mug 2 times Monday—coffee at 7 to drink, tea at 7:10 just to hold with both hands until Monday feels survivable.

- Characters: 138 (gate cap 140 — gate-legal)
- Bytes (UTF-8): 140
- Density notes: adds exact counts/times ("2 times", "at 7", "at 7:10") and a second drink ("tea"); ending "until Monday feels survivable" vs ours "until it stops feeling like Monday."

### (b) Second rival entry (different premise)

> Borrowed-Light Day: at 4:14, light one candle for no occasion, eat toast beside it, and let an ordinary Monday borrow a little ceremony.

- Characters: 136 (gate cap 140 — gate-legal)
- Bytes (UTF-8): 136
- Notes: date-pinned time (4:14 on 12/14), candle + toast ritual, warm closing image; name is three words vs our one.

No winner is declared here; §20 blind comparison is pending with the coordinator.

## Original-composition note

The entry is an original composition written for this pool: the combination (Mugday → chipped mug filled twice → first for caffeine → second just to hold with both hands → until it stops feeling like Monday) is not a canonical text, quote, or standard joke retrievable verbatim from the web. No winner text was copied; the sparring drafts above are a style rewrite of our own premise and an original rival, not champion text.

## Verification (clean runs)

- Run 1 (clean /tmp dir): exit 0; stdout == out/entry.txt == deliverable entry.txt byte-for-byte; md5 84b7d33900f16cec12dbf2649084e489.
- Run 2 (clean /tmp dir): exit 0; same md5, byte-identical.
- main.ts: Node stdlib only (`node:fs`, `node:path`); guard throws if chars outside 1–140 or entry contains a newline; writes to `MAKEFUN_OUTPUT_DIR` or `/output`, identical bytes to stdout; no trailing newline.
- Revision record: v1 ended "until Monday loses its grip" with "ugliest mug" / "only to hold" (132 chars); revised by EDIT to "chipped mug" / "just to hold" / "until it stops feeling like Monday" (137 chars) for warmth over bite, then re-verified ×2.
