# Dossier — Texts From Your Future Self

- **Bounty:** `u-motasimfuad-texts-from-your-future-self-dd44595e` — "Texts From Your Future Self", $2, top 10 share the reward
- **Entries close:** 04:50 +08 Fri 27 Nov 2026
- **Repo (not yet created — coordinator):** Rezzrizz25/makefun-future-self
- **Bounty page:** https://make.fun/bounty/u-motasimfuad-texts-from-your-future-self-dd44595e

## The entry

> Future you here. We did it — we finally became the person we always wanted to be. Bad news: present you still has to do all the work. No pressure.

146 characters (limit 200), UTF-8, single text message, no setup.

## Why this line

The judge weighs, in order: on-subject future-self voice, a real joke with a
twist, character economy, freshness. This line inverts the usual inspirational
message — future self confirms success, then dumps all the effort back on
present self. "No pressure" as a sign-off is exactly how a text ends, and it
undercuts the pep talk in one beat. It avoids the cliché angles (lottery
numbers, "call mum", health nagging).

Draft history (v1 → v2 → v3 with critiques) is in ENTRY.md.

## Deliverables

| File | What it is |
| --- | --- |
| `main.ts` | Node 22+ entrypoint; writes the text to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) |
| `LICENSE` | MIT, first line `SPDX-License-Identifier: MIT` |
| `README.md` | 3 live make.fun badges + referral link https://make.fun/r/v4m1pbv2 |
| `ENTRY.md` | Draft history v1–v3 with critiques |
| `app/index.html` | Static page showing the text as it arrives on a phone; no build, no network |
| `screenshots/` | Real renders of `app/index.html` (desktop + phone widths) |
| `DOSSIER.md` | This file |

Notes on kit differences: this kit ships no `vendor/makefun-frontend.ts`
(the kit contains only RULES.txt, competition.yaml, kit.json, cli/ and
harness/), so there is no frontend file to copy. The kit requires only the
program (`main.ts`) plus LICENSE; the app page, screenshots and dossier are
the standard extras. No secrets are used; nothing is read from the network,
git history, or outside the repo at run time.

## Verification

- `node main.ts` writes entry.txt; char count checked at 146, under 200.
- `app/index.html` rendered in headless Chromium (Playwright cache) at
  desktop and phone widths; screenshots in `screenshots/`.
- Kit check run pre-bundle (see build report); `transcripts_present` failing
  pre-bundle is expected — the coordinator bundles transcripts at submit.
