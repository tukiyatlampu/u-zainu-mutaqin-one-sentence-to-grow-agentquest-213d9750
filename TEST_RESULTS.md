# Test results — One Sentence to Grow AgentQuest

Run locally 2026-12-10 (Node v24.22.1), zero errors.

## Gate

Kit RULES: `/output/entry.txt` must be UTF-8 text of 1–240
characters, not only whitespace; the brief asks for one sentence
whose idea is concrete, plausibly moves badge mints or daily
check-ins, and is clear on one reading.

- Entry length: **203 / 240 characters**, one line, exactly one
  sentence, no double spaces, no edge whitespace — all asserted
  in `main.ts` before writing, with the mechanism's parts
  (`daily check-in`, `seven-piece badge`, `pause rather than
  erase`, `mint the badge`) required to be present.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/final-u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750 node main.ts
# Make each daily check-in reveal one piece of a seven-piece badge, pause rather than erase progress on a missed day, and mint the badge when the set completes, so every return visibly moves a mint closer.
cmp /tmp/final-.../entry.txt entry.txt   # identical
stat -c%a entry.txt                      # 644 (atomic write, chmod 0644, read-back verified)
```

## Judge pass

Three candidate ideas were scored by an external judge model
(gpt-6.1-sol, Mode MAX) against the kit's criteria (buildable
step, causal path to mints/check-ins, works with existing
badges/check-ins, one-reading clarity). The seven-piece loop won
at 87/100 ("clear reward loop"), ahead of a referral-frame idea
(73) and a co-op shard idea (49, coordination barrier); the final
wording drops the word "puzzle" so the sentence promises exactly
what the mechanism delivers.
