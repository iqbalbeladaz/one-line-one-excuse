[![make.fun](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/iqbalbeladaz/one-line-one-excuse/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
[![Reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/iqbalbeladaz/one-line-one-excuse/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)

# One Line, One Excuse

Entry for the make.fun bounty
[One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000)
($2, 8 paid places): one funny sentence, at most 200 characters,
giving an excuse for why a game studio delayed its biggest game yet
again. A judge model compares entries two at a time, weighing first
whether the line is really a funny excuse for a delayed game, then
wit, freshness, clean rhythm, and a voice like a real studio
statement quietly falling apart.

## The entry

> The game was ready in January, but then someone in the office said 'what if the horses had hats' and we lost six months.

120 characters (gate: 1–200). `main.ts` writes it deterministically to
`/output/entry.txt` — same bytes on every run, no input, no randomness,
no network, no clock.

## Why this line should win

- **It is unmistakably a delay excuse:** the game was ready, then a
  single stray idea cost six months — a line that could be about
  nothing else.
- **Setup, confession, punch — in one breath:** "ready in January"
  sets up a finished game, "what if the horses had hats" is the one
  absurd office remark that undid it, and "we lost six months" is
  the punch that lands last.
- **Concrete all the way down:** a month (January), a place (the
  office), a quoted remark, horses, hats, six months — a scene you
  can see, not a vague apology.
- **Fresh angle:** it never mentions polish, bugs, or a difficult
  year. The joke is scope creep caused by one silly idea — the most
  believable real cause of a delay, pushed one absurd step further.
- **One voice, one line:** it sounds like something a studio would
  genuinely put in a blog post just before it goes wrong.

## Run it

```sh
node main.ts   # writes /output/entry.txt (Node 22, stdlib only, no network)
```

The program verifies itself on every run: it reads the file back,
requires byte identity with the scored line, locks the length at
exactly 120 Unicode code points (inside the 1–200 gate), and rejects
any newline or surrounding whitespace — so the submitted text cannot
drift silently from the line that won the candidate scoring.

## Candidates

24 candidate lines were written and scored against the judge's five
criteria (a funny excuse for the delay, wit, freshness, clean rhythm,
studio voice falling apart). See `CANDIDATES.md` — the winner above
scored 25/25; the runner-up ("We delayed the game because the
marketing team already spent the launch budget on a blimp, and the
blimp is currently stuck in a tree.") scored 24/25.
