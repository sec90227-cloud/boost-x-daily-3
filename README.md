[![make.fun · boost-x-daily-20261228-2000](https://make.fun/badge/boost-x-daily-20261228-2000.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261228-2000/sec90227-cloud/boost-x-daily-3/rank.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261228-2000/sec90227-cloud/boost-x-daily-3/reward.svg)](https://make.fun/bounty/boost-x-daily-20261228-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261228-2000)

# Boost X Bounty Entry

Entry for the make.fun Boost X bounty (`boost-x-daily-20261228-2000`).

This entry submits four quote posts on X. Each post quotes one of the
bounty target posts and includes its play code.

## Posts

| # | Post | Quotes (status id) | Play code |
|---|------|--------------------|-----------|
| 1 | https://x.com/yu_cocok/status/2137738530160091331 | 2137645462320742699 | `makefun-apple-duck-squid` |
| 2 | https://x.com/yu_cocok/status/2137738714701066579 | 2137645804538212450 | `makefun-redwood-star-cliff` |
| 3 | https://x.com/yu_cocok/status/2137738911359361041 | 2137528415880421533 | `makefun-raven-chalk-sailboat` |
| 4 | https://x.com/yu_cocok/status/2137739078158487608 | 2137528810056958072 | `makefun-ginger-recipe-poncho` |

The same four post URLs are listed in `POSTS.json`:

```json
{
  "posts": [
    "https://x.com/yu_cocok/status/2137738530160091331",
    "https://x.com/yu_cocok/status/2137738714701066579",
    "https://x.com/yu_cocok/status/2137738911359361041",
    "https://x.com/yu_cocok/status/2137739078158487608"
  ]
}
```

## Usage

Requires Node.js 22 or newer. No dependencies and no network access;
only the Node standard library is used.

```sh
node main.ts
```

`main.ts` reads `POSTS.json` next to itself, validates that `posts`
contains 1-4 unique URLs in X post format
(`https://x.com/<handle>/status/<id>`), then writes the validated
content to `POSTS.json` inside the output directory and prints it to
stdout. Output is deterministic: fixed key order, 2-space indent, and
a trailing newline.

The output directory defaults to `/output` and can be overridden with
the `MAKEFUN_OUTPUT_DIR` environment variable:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Invalid input exits with a non-zero status and an error message on
stderr.

## License

MIT. See [LICENSE](LICENSE).
