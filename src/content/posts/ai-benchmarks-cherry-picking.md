---
title: "Why Every New AI Model Wins Its Own Benchmark Chart"
description: "A side-by-side look at three frontier AI launches shows how every lab wins its own headline chart and why slight benchmark variants can flip rankings."
pubDate: 2027-01-01
tags:
  - ai
  - evals
  - llm
  - engineering
featured: false
draft: false
---

Whenever a new AI model drops, I open the release blog and scroll straight to the benchmark chart. For a long time, I kept wondering the same thing: *how does every new model always seem to beat every other model?*

Recently, I read Hamel Husain and Antaripa Saha's [Lies, Damned Lies, and AI Benchmarks](https://hamel.dev/blog/posts/benchmarks/), which audits what goes wrong *inside* public benchmarks (flawed tasks, broken graders, and leaky answer keys). Curious what happens one layer up on the **release charts** themselves, I put three major launches released within about a month side by side: [Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) (Nov 18), [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) (Dec 11), and [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) (Dec 21).

Two simple patterns explain it:

1. **Every lab picks the tests (and metrics) that show its model in the best light.**
2. **When benchmark labels match exactly, scores match to the decimal, yet tiny differences in test versions or runners swing scores by 4 to 15 points and even flip who wins.**

---

## 1. Every Model Wins Its Own Headline Chart

Look at the **headline benchmark table** on each launch page, counting rows where at least one external rival is actually scored:

| Release Blog | Head-to-Head Rows | Own Model Ranked #1 | What Stands Out |
| :--- | :---: | :---: | :--- |
| **Gemini 4 Neon** (Google, Nov 18) | 19 rows | **16 / 19 (84%)** | Beats Claude Opus 5.5 in 16 of 18 shared rows |
| **GPT-6.3 Astra** (OpenAI, Dec 11) | 9 rows | **7 / 9 (78%)** | Prints cost per task on all 9 rows; wins on cost in the 2 it trails |
| **Claude Opus 5.6** (Anthropic, Dec 21) | 8 rows | **7 / 8 (88%)** | Single loss is workflow automation (table also has 3 Claude-only rows) |

Every lab looks dominant on its own page. Three choices make that happen:

- **Different tests on every scoreboard.** Only five benchmarks overlap between Google's and OpenAI's launch tables. In legal work alone, all three labs claim #1 using three different legal benchmarks (Google cites a Vals legal-research test, OpenAI uses Harvey's pass-rate test, and Anthropic uses Harvey's newer Elo rating). Similarly, Google and Anthropic both test business-workflow automation, while OpenAI's table leaves workflow automation out.
- **The same two models look different on someone else's chart.** Put Gemini 4 Neon and Claude Opus 5.5 side by side: on Google's launch page, Neon wins almost every row; on OpenAI's table, the gap narrows and Opus 5.5 beats Neon across every coding test.
- **Shifting the spotlight to cost when accuracy trails.** OpenAI prints cost per task across its whole table, then adds a medium-effort chart underneath featuring just three tests: two of them are the exact two rows where Astra trailed on raw accuracy, highlighting a clear cost edge instead.

Some of this reflects genuine focus on new capabilities (like 3D design, long context, or cost efficiency), not bad faith. Even so, the effect on a reader is the same: every launch chart is a home game.

---

## 2. Identical Tests Match; Slight Variants Flip the Winner

Here is the surprise when you cross-check all three blogs: **nobody is shading rivals' scores on the exact same test.** On the one shared benchmark with an identical name and version everywhere (*scientific terminal tasks*), every blog reports the exact same numbers to the decimal. Anthropic's table also repeats Google's and OpenAI's self-reported command-line coding scores unchanged.

The big swings show up whenever a small suffix, test runner, or version changes, even though a casual reader sees what looks like the same benchmark:

| Test Area *(Benchmark)* | Gemini 4 Neon<br>(Google, Nov 18) | GPT-6.3 Astra<br>(OpenAI, Dec 11) | Claude Opus 5.6<br>(Anthropic, Dec 21) |
| :--- | :---: | :---: | :---: |
| **Scientific terminal tasks**<br>*(Terminal-Bench-Science 0.1)* | 70.5%<br>*(same on all 3 blogs)* | 78.9%<br>*(same on both blogs)* | 79.3% |
| **Command-line coding**<br>*(Terminal-Bench 4.1)* | 65.2% *(Google & Anthropic)*<br>61.2% *(OpenAI / AA run)* | 67.3%<br>*(same on both blogs)* | 73.0% |
| **Real-world repo coding**<br>*(FrontierCode 2.0)* | 46.2% *(Main)*<br>44.4% *(-AA track)* | 44.1% *(Main, Anthropic blog)*<br>48.4% *(-AA track, OpenAI blog)* | 57.6% *(Main)* |
| **Business workflows**<br>*(AutomationBench)* | 56.3% *(unversioned, Google)*<br>71.0% *(v1.5, Anthropic)* | 45.0% *(v1.5, Anthropic)* | 63.0% *(v1.5)* |

Look at what those subtle label differences do:

- **The ranking itself flips on repo coding.** Gemini 4 Neon beats GPT-6.3 Astra on the `Main` track, while GPT-6.3 Astra beats Gemini 4 Neon on the `-AA` track.
- **Different test runners move command-line coding by 4 points.** Google's self-reported run ("cheating adjusted accuracy") puts Gemini 4 Neon 4 points higher than the independent Artificial Analysis run in OpenAI's table.
- **Version updates swing scores even further, in both directions.** Moving from Google's unversioned business-workflow row to v1.5 on Anthropic's chart lifts Gemini 4 Neon by nearly 15 points, favoring a rival.

These aren't fabricated numbers; they just show how sensitive agent benchmarks are to wrappers, runners, and task versions. (In one talk cited in Hamel's post, simply clarifying unstated prompt rules moved a single model by 26 points on an earlier Terminal-Bench release.)

That scale matters when reading launch charts: a 1- to 2-point lead sits well inside normal variant noise, whereas a 10+ point lead on an identical track (like Claude Opus 5.6's edge on repo coding) is much harder to explain away.

---

## The Takeaway

Release-blog benchmark charts are highlight reels, not controlled experiments.

**Never compare a score across two release blogs unless the benchmark name, version, suffix, and effort setting all match.** Treat 1- to 4-point leads across charts as noise, use benchmarks to shortlist models worth trying, and test the finalists on 20 to 30 real prompts from your own day-to-day workflow before choosing a winner.

---

## Sources

- [Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) and [Gemini 4 Neon Model Card (PDF)](https://storage.googleapis.com/deepmind-media/Model-Cards/Gemini-4-Neon-Model-Card.pdf) (Google DeepMind, Nov 18, 2026)
- [Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) (OpenAI, Dec 11, 2026)
- [Claude Opus 5.6 & Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) (Anthropic, Dec 21, 2026)
- [Lies, Damned Lies, and AI Benchmarks](https://hamel.dev/blog/posts/benchmarks/) by Hamel Husain & Antaripa Saha
