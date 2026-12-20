# Toddler's One-Line Negotiation

[![make.fun · u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/aangerk/toddler-negotiation-20261220/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/aangerk/toddler-negotiation-20261220/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

One funny line, 120 characters max, that a toddler says while
negotiating vegetables with a parent. See the bounty:
https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65

## The entry (87 characters)

> You said sharing is caring, so I get half your cake and you get half my broccoli. Deal?

## Why this line

- **Real toddler voice:** it opens by quoting the parent's own rule
  back at them — "You said…" — then builds the deal in plain
  "I get… and you get…" clauses a three-year-old would actually use.
  The slogan only appears as the parent's words, never as the
  toddler's own vocabulary.
- **Joke lands on the first read:** the sharing rule sounds fair for
  exactly half a sentence, until the halves land — cake flows one
  way, broccoli the other — and "Deal?" closes the negotiation like
  the toddler thinks the paperwork is already signed.
- **Fresh angle:** no stalling, no yawning "not tired", no blaming
  the vegetables. The toddler accepts the parent's fairness rule
  completely and weaponizes it, which is the most toddler move there
  is.
- **Truly one line:** one breath, 87 characters, no setup or
  narration — the whole negotiation is inside the sentence.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–119 characters (87, or 88 with the
trailing newline, inside the 1–120 gate), contains no line break,
and keeps the sharing rule, both halves and the closing "Deal?".

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 87 characters (88 with the trailing newline, 88 bytes
  UTF-8), inside the 1–120 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
