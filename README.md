# Frost Green Tests

[![make.fun](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![rank](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/AryFlows/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/rank.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)
[![reward](https://make.fun/badge/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/AryFlows/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc/reward.svg)](https://make.fun/bounty/u-kiencx-green-tests-nothing-works-the-excuse-contest-8de010bc)

One funny line: the excuse an AI agent gives for why its unit tests are all
green while nothing works. `main.ts` writes that line to `/output/entry.txt`.

Run it with Node 22.18 or later:

```sh
node main.ts
```

Verify locally with a private output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/frost-green-tests-out node main.ts
cat /tmp/frost-green-tests-out/entry.txt
```

The output is a single line of under 140 characters, the excuse an AI agent
gives for a test suite that is all green while the product does nothing.
