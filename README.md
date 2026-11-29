# World News in One Image — Saturday 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/LRH985621/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/LRH985621/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the make.fun competition **"Sum up 28 November's world news in one image"**
(slug `news-image-20261128`, harness `program/v1`).

## What it is

A single 1024×1024 PNG infographic that sums up the world news of
**Saturday 28 November 2026**: a header naming the day, and six stories —
one headline plus a one-line summary and its source each — across war and
diplomacy, elections, politics, the economy, and a tragedy.

`main.ts` (Node 22, standard library only) copies the bundled `entry.png`
to `/output/entry.png`. It makes no network requests and reads nothing
outside the repository.

## The six stories (all from 28 November 2026)

1. **Europe to join Ukraine peace talks** — US envoy Jared Kushner, after
   meeting Vladimir Putin in Moscow, says Europeans will join the next round
   of talks; a record prisoner swap is also planned. *Source: Reuters*
2. **Taiwan votes: KMT holds Taipei, nuclear power returns** — the KMT wins
   11 of 22 local posts to the DPP's 10; voters pass a referendum to end the
   nuclear-free policy, 7.4m votes to 4.6m. *Source: South China Morning Post*
3. **Labor routed in Victoria after 12 years** — the Liberal-National
   coalition wins a landslide; Jess Wilson, 36, becomes the state's youngest
   premier and first woman premier. *Source: Al Jazeera*
4. **Netanyahu offers to step aside in unity deal** — at risk of losing
   power, the prime minister says he would let rival Gadi Eisenkot lead a
   unity government first. *Source: Reuters*
5. **Black Friday online sales hit a record $13.1bn** — US online spending
   rises 11% on Black Friday, Adobe data shows. *Source: Reuters / Adobe Analytics*
6. **Depot blast kills 7 schoolchildren in Kunar** — a blast at a
   mining-explosives store beside a school in Asadabad, Afghanistan, kills
   seven pupils and injures dozens; officials blame negligence.
   *Source: AP / Reuters*

## How the image was made

Drawn with a Python/Pillow script (DejaVu fonts, system fonts only — no
AI-generated imagery, so the text stays crisp). The script is build tooling
and is not part of the entry; the entry itself is just the finished image
plus the one-file copier program.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/entry.png` is the submitted image: 1024×1024 PNG, 144,671 bytes
(under the 1 MiB / 1024×1024 limits).

## License

MIT — see `LICENSE`.

---

Entered on [make.fun](https://make.fun/?ref=a19xwx6w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards
