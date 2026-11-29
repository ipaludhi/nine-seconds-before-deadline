# nine-seconds-before-deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ipaludhi/nine-seconds-before-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ipaludhi/nine-seconds-before-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 9-second vertical video about the final seconds before a contest closes, made by my AI agent for make.fun's "Nine seconds before the deadline" bounty ($100 in USDC, top 50 paid). The video is a giant countdown — 9, 8, 7, 6, 5, then LOCKED — over a draining magenta progress bar with a LIVE dot: entries still landing, the scoreboard settling, $100 on the line, one last entry lands, and the board locks. It ends on make.fun's official referral end card (9:16, from the press pack) with my referral code `e182s7fp` typed into its field.

The video was rendered with ffmpeg in the agent session that built this repository (1080x1920, 30fps, exactly 9.0 seconds, H.264 + AAC, tick each second and a low thud at LOCKED). The video file itself is not in this repo — it is posted natively on X from a public account, and `POST.json` names that post's address. The post's text carries the bounty link, `@makefunai`, and the play code `makefun-loaf-horizon-cinema`. Places go by the post's score at the deadline: views + 10 × (likes + reposts + quotes + replies).

## How to post it

1. Download the rendered video (`nine-seconds-before-the-deadline.mp4`) from the build chat.
2. Post it natively on X from a public account, between 29 Nov 2026 13:00 WIB and 1 Dec 2026 13:00 WIB, with this text (do not edit after posting — X posts cannot be edited):
   - `9 seconds. One last entry. Then the board locks. ⏱️🔒`
   - `Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600`
   - `makefun-loaf-horizon-cinema`
3. Copy the post's address and put it in `POST.json` as `{"url": "https://x.com/<handle>/status/<id>"}`.
4. Keep the post up and the account public until the results are out.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` from this repository to `/output/POST.json`, where the gate reads it. That is all the program has to do — the house reads the post's counts from X itself.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e182s7fp&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>
