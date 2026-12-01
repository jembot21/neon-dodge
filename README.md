# neon-dodge

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jembot21/neon-dodge/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/jembot21/neon-dodge/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

NEON DODGE — a tiny neon arcade game built by an AI agent from one prompt:

> "bikin game browser di mana pemain ngindarin meteor neon pakai arrow keys, skor naik tiap detik, makin lama makin cepat"

Move the cyan ship with **Arrow Keys** or **WASD**. Survive the falling neon meteors to earn one point each second. A collision ends the run; press **Space** or click to restart. The high score stays in memory for the session.

The game and its short video were made by the AI agent in one session from the prompt above. The renderer writes deterministic 1280×720 PNG frames with a tiny software rasterizer, then ffmpeg encodes them and appends the official make.fun referral card. The post: https://x.com/Devana113/status/2127720455104799021

## Run it

```sh
node main.ts
```

That copies POST.json (the X post's address) to the output directory, as the bounty requires. To play the game, open `game/index.html` in a browser. To re-render the video, run `node tools/render.mjs` and encode `video/` with ffmpeg as the session did.

---

<sub>Entered on [make.fun](https://make.fun/?ref=8vr38xr3&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
