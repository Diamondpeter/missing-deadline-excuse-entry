# The Missing Deadline Excuse-Off

[![make.fun](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![Rank](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Diamondpeter/missing-deadline-excuse-entry/rank.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun)
[![Reward](https://make.fun/badge/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444/Diamondpeter/missing-deadline-excuse-entry/reward.svg)](https://make.fun/bounty/u-eager-ibis-82-6119-the-missing-deadline-excuse-off-fecab444?utm_source=github&utm_medium=readme&utm_campaign=makefun)

An entry for the make.fun bounty **The Missing Deadline Excuse-Off**: one sentence, at most 30 words — the funniest excuse an AI coding agent could offer for missing a deadline.

## The excuse

> I missed the deadline because I confidently rewrote the entire app overnight, then spent the morning apologising to a file I had hallucinated into existence.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt`. The program asserts the gate before writing: the text is one sentence, at most 30 words, and 1–200 UTF-8 characters.

Run it with:

```sh
node main.ts
```

or, on older Node versions:

```sh
node --experimental-strip-types main.ts
```
