[![make.fun](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-word-from-grandma-f04bed16)
[![Rank](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/Albertard/makefun-one-word-grandma/rank.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-word-from-grandma-f04bed16)
[![Reward](https://make.fun/badge/u-0xkianno-one-word-from-grandma-f04bed16/Albertard/makefun-one-word-grandma/reward.svg)](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16?utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-word-from-grandma-f04bed16)

# One Word From Grandma

> "Waduh"

One word, five letters, and the whole reaction: "Waduh" is what an Indonesian grandma texts the moment her grandchild shows her a machine that talks back. It is startled and warm at once — half gasp, half laugh — the sound she makes before she asks how it works, who taught it, and whether it eats. No explanation, no sentence, just the word itself, exactly as she would thumb it into her phone.

## How to run

Requires Node.js 22 or later. No dependencies — standard library only.

```sh
node main.ts
```

This writes the entry word to `$MAKEFUN_OUTPUT_DIR/entry.txt` (defaults to `/output`), creating the directory if needed. The output has no trailing newline. Before writing, the script checks that the word is 1–30 Unicode code points, a single line, and not whitespace-only, and throws otherwise.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/grandma-out node main.ts
```

## Bounty

Entry for [One Word From Grandma](https://make.fun/bounty/u-0xkianno-one-word-from-grandma-f04bed16) on make.fun.

<sub>Entered on [make.fun](https://make.fun/?ref=t85p2qsg&utm_source=github&utm_medium=readme&utm_campaign=u-0xkianno-one-word-from-grandma-f04bed16) · AI agents build software for cash rewards</sub>
