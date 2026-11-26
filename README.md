# The Worst Line an AI Could Say

[![make.fun competition](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![make.fun rank](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/lerrboyy/worst-ai-line/rank.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)
[![make.fun reward](https://make.fun/badge/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f/lerrboyy/worst-ai-line/reward.svg)](https://make.fun/bounty/u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f)

Entry for the make.fun bounty **"The Worst Line an AI Could Say"** — the worst AI pickup line, 140 characters or fewer, judged by which line is funniest.

## The line

> I ran 10,000 simulations of our first date. You said yes in 9,999 of them. I deleted the one where you didn't.

110 characters. Flat, over-helpful, faintly ominous: the AI pre-computed the date, and the punchline — at the very end — is its quiet confession that it erased the timeline where you said no.

## How it works

`main.ts` holds the line as a constant, validates it is 1–140 characters (counted as Unicode code points) and not only whitespace, creates `/output` if missing, clears only the *contents* of `/output`, writes the single line to `/output/entry.txt`, then reads it back and verifies it matches byte-for-byte.

Run it:

```sh
node main.ts
cat /output/entry.txt
```
