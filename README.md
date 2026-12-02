# Round trips leave the organic side

**Trust label:** `educational-reference`  
**Catalog:** [wax-ecosystem-blueprint-catalog](https://github.com/pixel-journey/wax-ecosystem-blueprint-catalog)

alice to bob for 100 and bob to alice for 40. Wash is 80. Organic is 60. Residual on the larger leg is 60. Wash share is 80/140. One direction is not wash. A self-trade of 10 is wash 10 and organic 0. `compareOrganic` of that round trip against a one-way 50 sale has washDelta **80**. `Alice` is refused: names are `a-z`, `1-5`, and dots, with no trim. No market is scanned. There is no clock.

The course is [EDUCATION.md](./EDUCATION.md).

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/wash.ts` | `organic()` with per-pair wash, **residual**, **washShare**, **`compareOrganic`** |
| `src/wash.test.ts` | 100/40, one-way, self-trade, compare |
| `src/usecases.ts` | HTTP requests, built and not sent |
| `src/api.ts` | Unsent WAX query builders |
| `src/Demo.tsx` | Scenario picker + pair list |
| [docs/API-USAGE.md](docs/API-USAGE.md) | Optional sales sample is not this math |
| `docs/PRIOR-SCOPE.md` | The July README. It describes a product this tree does not ship |

`npm test` runs the rules. `npm run dev` opens the page.

## Where the neighboring idea lives

A time-window reverse-pair flag lives in [wax-nft-wash-trading-pattern-flag](https://github.com/pixel-journey/wax-nft-wash-trading-pattern-flag). This repo does not decide that a pair is suspicious. It only subtracts matched two-way volume. The July product description is in `docs/PRIOR-SCOPE.md` and is not what this tree does.

## Queries

`executed` is false. This repo did not call any host. No transaction is invented. Amounts are not WAX transfers. This is not AtomicAssets v2 backing.
