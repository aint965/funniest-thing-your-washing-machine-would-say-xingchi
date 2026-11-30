# The Funniest Thing Your Washing Machine Would Say

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%3E%3D22-green.svg)](https://nodejs.org/)

A one-line entry for the make.fun competition "The Funniest Thing Your Washing Machine Would Say". The program writes a single first-person joke in a washing machine's voice to `entry.txt` — a smug little confession from the rinse cycle, where the machine catches the owner's supposedly hand-wash-only sweater in a lie it has been telling them both.

> "I live for the rinse: that's when your 'hand wash only' sweater admits it lied to us both."

## How to run

Requires Node 22 or later. No dependencies, no input, no network.

```sh
node main.ts
```

This writes the line to `/output/entry.txt` (or to `$OUTPUT_DIR/entry.txt` when `OUTPUT_DIR` is set).
